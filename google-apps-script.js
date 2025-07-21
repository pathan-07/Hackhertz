// Google Apps Script code to handle form submissions and add them to a spreadsheet
// Instructions:
// 1. Go to https://script.google.com/
// 2. Create a new project
// 3. Copy and paste this code
// 4. Save the project
// 5. Deploy as a web app:
//    - Click on "Deploy" > "New deployment"
//    - Select type: "Web app"
//    - Set "Execute as" to "Me"
//    - Set "Who has access" to "Anyone"
//    - Click "Deploy"
// 6. Copy the web app URL and replace the scriptUrl in the RegistrationForm.tsx component

// Configuration
const CONFIG = {
  SPREADSHEET_NAME: 'HackHertz Registrations',
  SHEET_NAME: 'Registrations',
  ENABLE_EMAIL_NOTIFICATIONS: false, // Set to true to enable email notifications
  ADMIN_EMAIL: 'your.email@example.com', // Email to receive notifications
  SEND_CONFIRMATION_EMAIL: false // Set to true to send confirmation emails to registrants
};

// Main function to handle POST requests from the form
function doPost(e) {
  try {
    // Get form data from the request
    let data;
    
    // Check if the data is coming as form parameters or JSON
    if (e.parameter) {
      // Form submission data
      data = e.parameter;
    } else if (e.postData && e.postData.contents) {
      // JSON data
      try {
        data = JSON.parse(e.postData.contents);
      } catch (parseError) {
        // If JSON parsing fails, try to parse as URL encoded form data
        data = {};
        const formData = e.postData.contents.split('&');
        for (let i = 0; i < formData.length; i++) {
          const pair = formData[i].split('=');
          data[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1] || '');
        }
      }
    } else {
      throw new Error('No data received');
    }

    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'college', 'year', 'teamName', 'teamSize'];
    for (const field of requiredFields) {
      if (!data[field]) {
        throw new Error(`Missing required field: ${field}`);
      }
    }
    
    // Validate payment screenshot
    if (!data.paymentScreenshot) {
      throw new Error('Payment screenshot is required');
    }

    // Validate email format
    if (!validateEmail(data.email)) {
      throw new Error('Invalid email format');
    }

    // Get or create the spreadsheet
    const spreadsheet = getOrCreateSpreadsheet();

    // Get or create the registrations sheet
    const sheet = getOrCreateSheet(spreadsheet, CONFIG.SHEET_NAME);

    // Check if this email is already registered
    if (isEmailAlreadyRegistered(sheet, data.email)) {
      return createJsonResponse({
        result: 'error',
        error: 'This email is already registered'
      });
    }

    // Format the data for the spreadsheet
    const rowData = formatDataForSpreadsheet(data);

    // Append the data to the sheet
    sheet.appendRow(rowData);

    // Send email notifications if enabled
    if (CONFIG.ENABLE_EMAIL_NOTIFICATIONS) {
      sendAdminNotification(data);

      if (CONFIG.SEND_CONFIRMATION_EMAIL) {
        sendConfirmationEmail(data);
      }
    }

    // Return success response
    return createJsonResponse({ result: 'success' });

  } catch (error) {
    // Log the error and return an error response
    console.error('Error processing form submission: ' + error);
    return createJsonResponse({
      result: 'error',
      error: error.toString()
    });
  }
}

// Handle GET requests (for testing)
function doGet() {
  return createJsonResponse({ status: 'The service is running.' });
}

// Helper Functions

// Get existing spreadsheet or create a new one
function getOrCreateSpreadsheet() {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  let spreadsheet;

  if (!spreadsheetId) {
    // Create a new spreadsheet
    spreadsheet = SpreadsheetApp.create(CONFIG.SPREADSHEET_NAME);
    PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', spreadsheet.getId());

    // Share the spreadsheet with the admin (if email notifications are enabled)
    if (CONFIG.ENABLE_EMAIL_NOTIFICATIONS && CONFIG.ADMIN_EMAIL) {
      spreadsheet.addEditor(CONFIG.ADMIN_EMAIL);
    }
  } else {
    // Use existing spreadsheet
    try {
      spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    } catch (e) {
      // If the spreadsheet doesn't exist anymore, create a new one
      spreadsheet = SpreadsheetApp.create(CONFIG.SPREADSHEET_NAME);
      PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', spreadsheet.getId());
    }
  }

  return spreadsheet;
}

// Get existing sheet or create a new one with headers
function getOrCreateSheet(spreadsheet, sheetName) {
  let sheet = spreadsheet.getSheetByName(sheetName);

  if (!sheet) {
    // Create a new sheet
    sheet = spreadsheet.insertSheet(sheetName);

    // Add headers
    const headers = [
      'Timestamp',
      'Team Leader Name',
      'Email',
      'Phone',
      'College/University',
      'Year of Study',
      'Team Name',
      'Team Size',
      'Registration ID',
      'Payment Status',
      'Payment Screenshot'
    ];
    
    // Add member headers dynamically based on max team size (5)
    for (let i = 2; i <= 5; i++) {
      headers.push(`Member ${i} Name`);
      headers.push(`Member ${i} Email`);
      headers.push(`Member ${i} Phone`);
      headers.push(`Member ${i} College`);
      headers.push(`Member ${i} Year`);
    }
    
    sheet.appendRow(headers);

    // Format headers
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#4285F4').setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);

    // Auto-resize columns
    sheet.autoResizeColumns(1, headers.length);
  }

  return sheet;
}

// Format data for the spreadsheet
function formatDataForSpreadsheet(data) {
  const timestamp = new Date();
  const registrationId = generateRegistrationId();

  const rowData = [
    timestamp,                // Timestamp
    data.name,                // Team Leader Name
    data.email,               // Email
    data.phone,               // Phone
    data.college,             // College/University
    data.year,                // Year of Study
    data.teamName,            // Team Name
    data.teamSize,            // Team Size
    registrationId,           // Registration ID
    'Pending',                // Payment Status (Pending until verified)
    data.paymentScreenshot || '' // Payment Screenshot (base64 data)
  ];
  
  // Add team member data (up to 4 additional members for team size 5)
  const teamSize = parseInt(data.teamSize);
  for (let i = 2; i <= 5; i++) {
    const memberKey = `member_${i}_`;
    if (i <= teamSize) {
      // Add member data if they exist
      rowData.push(data[memberKey + 'name'] || '');
      rowData.push(data[memberKey + 'email'] || '');
      rowData.push(data[memberKey + 'phone'] || '');
      rowData.push(data[memberKey + 'college'] || '');
      rowData.push(data[memberKey + 'year'] || '');
    } else {
      // Add empty cells for unused member slots
      rowData.push('', '', '', '', '');
    }
  }
  
  return rowData;
}

// Check if email is already registered
function isEmailAlreadyRegistered(sheet, email) {
  const data = sheet.getDataRange().getValues();

  // Skip the header row
  for (let i = 1; i < data.length; i++) {
    if (data[i][2] === email) { // Email is in column 3 (index 2)
      return true;
    }
  }

  return false;
}

// Generate a unique registration ID
function generateRegistrationId() {
  const prefix = 'SSIT';
  const timestamp = new Date().getTime().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}-${timestamp}-${random}`;
}

// Send notification email to admin
function sendAdminNotification(data) {
  if (!CONFIG.ADMIN_EMAIL) return;

  const subject = `New HackHertz Registration: ${data.name}`;
  const body = `
    A new registration has been submitted for the HackHertz:
    
    Name: ${data.name}
    Email: ${data.email}
    Phone: ${data.phone}
    College/University: ${data.college}
    Year of Study: ${data.year}
    Team Name: ${data.teamName}
    Team Size: ${data.teamSize}
    
    Registration Time: ${new Date().toLocaleString()}
  `;

  try {
    MailApp.sendEmail(CONFIG.ADMIN_EMAIL, subject, body);
  } catch (e) {
    console.error('Failed to send admin notification email:', e);
  }
}

// Send confirmation email to registrant
function sendConfirmationEmail(data) {
  const subject = 'Your HackHertz Registration Confirmation - Payment Under Review';
  const body = `
    Dear ${data.name},
    
    Thank you for registering for Hack with SSIT! Your registration has been received successfully.
    
    Registration Details:
    - Team Name: ${data.teamName}
    - Team Size: ${data.teamSize}
    - College/University: ${data.college}
    - Payment Status: Pending (Under Review)
    
    Your payment screenshot has been received and is currently under review. We'll notify you once your payment is verified and your registration status is updated to "Approved".
    
    Please keep your payment receipt safe for future reference.
    
    If you have any questions, please don't hesitate to contact us.
    
    Best regards,
    The Hack with SSIT Team
  `;

  try {
    MailApp.sendEmail(data.email, subject, body);
  } catch (e) {
    console.error('Failed to send confirmation email:', e);
  }
}

// Function to update payment status (to be called manually by admin)
function updatePaymentStatus(email, status) {
  try {
    const spreadsheet = getOrCreateSpreadsheet();
    const sheet = getOrCreateSheet(spreadsheet, CONFIG.SHEET_NAME);
    const data = sheet.getDataRange().getValues();
    
    // Find the row with the matching email
    for (let i = 1; i < data.length; i++) {
      if (data[i][2] === email) { // Email is in column 3 (index 2)
        sheet.getRange(i + 1, 10).setValue(status); // Payment Status is in column 10
        
        // Send notification email if approved
        if (status === 'Approved') {
          sendApprovalEmail(data[i][1], email, data[i][6]); // name, email, teamName
        }
        
        return { result: 'success', message: `Payment status updated to ${status}` };
      }
    }
    
    return { result: 'error', message: 'Email not found' };
  } catch (error) {
    console.error('Error updating payment status:', error);
    return { result: 'error', message: error.toString() };
  }
}

// Send approval email
function sendApprovalEmail(name, email, teamName) {
  const subject = 'Registration Approved - Hack with SSIT';
  const body = `
    Dear ${name},
    
    Great news! Your payment has been verified and your registration for Hack with SSIT has been APPROVED.
    
    Registration Details:
    - Team Name: ${teamName}
    - Status: Approved ✅
    
    You're all set for the HackHertz! We'll send you more details about the event schedule, venue, and other important information closer to the event date.
    
    Get ready to hack and innovate!
    
    Best regards,
    The Hack with SSIT Team
  `;

  try {
    MailApp.sendEmail(email, subject, body);
  } catch (e) {
    console.error('Failed to send approval email:', e);
  }
}

// Validate email format
function validateEmail(email) {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return regex.test(email);
}

// Create JSON response
function createJsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}