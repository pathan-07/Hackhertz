import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check, Loader2, AlertCircle, Upload, Users, CreditCard, ArrowLeft, ArrowRight } from 'lucide-react';
import { QRCode } from './QRCode';

export const RegistrationForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    teamInfo: {
      teamName: '',
      collegeName: '',
      teamSize: 4
    },
    memberDetails: {
      members: []
    },
    paymentData: {
      qrCodeImage: '',
      paymentScreenshot: null
    }
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const fileInputRef = useRef(null);

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [touched, setTouched] = useState({});

  const handleTeamInfoChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      teamInfo: {
        ...prev.teamInfo,
        [name]: name === 'teamSize' ? parseInt(value) : value
      }
    }));

    // Clear error when field is edited
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: undefined }));
    }
    
    // Initialize team members array when team size changes
    if (name === 'teamSize') {
      const size = parseInt(value);
      const currentMembers = [...formData.memberDetails.members];
      
      // Create empty members up to the selected size (including leader)
      const newMembers = [];
      for (let i = 0; i < size; i++) {
        newMembers[i] = currentMembers[i] || {
          name: '',
          email: '',
          phoneNumber: '',
          yearOfStudy: '',
          isLeader: i === 0 // First member is the leader
        };
      }
      
      setFormData(prev => ({
        ...prev,
        memberDetails: { members: newMembers }
      }));
    }
  };
  
  const handleMemberChange = (index, field, value) => {
    const updatedMembers = [...formData.memberDetails.members];
    updatedMembers[index] = { ...updatedMembers[index], [field]: value };
    
    setFormData(prev => ({
      ...prev,
      memberDetails: { members: updatedMembers }
    }));
    
    // Clear error when field is edited
    if (formErrors.members && formErrors.members[index] && formErrors.members[index][field]) {
      const updatedErrors = { ...formErrors };
      if (updatedErrors.members && updatedErrors.members[index]) {
        updatedErrors.members[index][field] = undefined;
      }
      setFormErrors(updatedErrors);
    }
  };
  
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({
        ...prev,
        paymentData: {
          ...prev.paymentData,
          paymentScreenshot: e.target.files[0]
        }
      }));
      setFormErrors(prev => ({ ...prev, paymentScreenshot: undefined }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    if (name === 'teamName') {
      validateField(name, formData.teamInfo.teamName);
    } else if (name === 'collegeName') {
      validateField(name, formData.teamInfo.collegeName);
    }
  };

  const validateField = (name, value) => {
    let error;

    switch (name) {
      case 'teamName':
        if (!value.trim()) {
          error = 'Team name is required';
        }
        break;

      case 'collegeName':
        if (!value.trim()) {
          error = 'College name is required';
        }
        break;
    }

    setFormErrors(prev => ({ ...prev, [name]: error }));
    return !error;
  };

  const validateMemberField = (index, field, value) => {
    let error;

    switch (field) {
      case 'name':
        if (!value.trim()) {
          error = 'Name is required';
        } else if (value.trim().length < 3) {
          error = 'Name must be at least 3 characters';
        }
        break;

      case 'email':
        if (!value.trim()) {
          error = 'Email is required';
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}$/i.test(value)) {
          error = 'Invalid email address';
        }
        break;

      case 'phoneNumber':
        if (!value.trim()) {
          error = 'Phone number is required';
        } else if (!/^\\d{10}$/i.test(value.replace(/[^0-9]/g, ''))) {
          error = 'Phone number must be 10 digits';
        }
        break;

      case 'yearOfStudy':
        if (!value) {
          error = 'Year of study is required';
        }
        break;
    }

    const updatedErrors = { ...formErrors };
    if (!updatedErrors.members) {
      updatedErrors.members = {};
    }
    if (!updatedErrors.members[index]) {
      updatedErrors.members[index] = {};
    }
    updatedErrors.members[index][field] = error;
    setFormErrors(updatedErrors);
    
    return !error;
  };

  const validatePaymentScreenshot = () => {
    if (!formData.paymentData.paymentScreenshot) {
      setFormErrors(prev => ({ ...prev, paymentScreenshot: 'Payment screenshot is required' }));
      return false;
    }
    return true;
  };

  const validateForm = () => {
    // Determine which fields to validate based on current step
    let isValid = true;
    
    if (currentStep === 1) {
      // Validate team info fields
      const teamFields = ['teamName', 'collegeName'];
      const touchedFields = teamFields.reduce((acc, field) => {
        acc[field] = true;
        return acc;
      }, {});

      setTouched(touchedFields);

      // Validate team name and college name
      if (!validateField('teamName', formData.teamInfo.teamName)) {
        isValid = false;
      }
      if (!validateField('collegeName', formData.teamInfo.collegeName)) {
        isValid = false;
      }
    } else if (currentStep === 2) {
      // Validate team members
      const teamSize = formData.teamInfo.teamSize;
      for (let i = 0; i < teamSize; i++) {
        const member = formData.memberDetails.members[i] || { 
          name: '', 
          email: '', 
          phoneNumber: '', 
          yearOfStudy: '', 
          isLeader: i === 0 
        };
        
        // Validate each field except isLeader
        const fieldsToValidate = ['name', 'email', 'phoneNumber', 'yearOfStudy'];
        fieldsToValidate.forEach(field => {
          if (!validateMemberField(i, field, member[field])) {
            isValid = false;
          }
        });
      }
    } else if (currentStep === 3) {
      // Validate payment screenshot
      if (!validatePaymentScreenshot()) {
        isValid = false;
      }
    }

    return isValid;
  };

  const nextStep = () => {
    if (validateForm()) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields before submission
    if (!validateForm()) {
      return; // Stop submission if validation fails
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // Google Apps Script web app URL
      const scriptUrl = 'https://script.google.com/macros/s/AKfycbzMfUJ8npLPnNrHpziasYu26_HkViaSxbyQ54W7KkSbAZ8dyvhdKQ3KZ2yTh4OZjmInvQ/exec';

      // Create a hidden iframe for the response
      const iframe = document.createElement('iframe');
      iframe.name = 'hidden-iframe';
      iframe.style.display = 'none';
      document.body.appendChild(iframe);

      // Create a form that targets the iframe
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = scriptUrl;
      form.target = 'hidden-iframe';
      form.style.display = 'none';

      // Add form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'members') {
          // Handle members array
          const members = value;
          members.forEach((member, index) => {
            Object.entries(member).forEach(([memberField, memberValue]) => {
              const input = document.createElement('input');
              input.type = 'hidden';
              input.name = `member_${index + 2}_${memberField}`;
              input.value = String(memberValue);
              form.appendChild(input);
            });
          });
        } else if (key === 'paymentScreenshot') {
          // Handle file upload - convert to base64
          if (value) {
            const file = value;
            const reader = new FileReader();
            reader.onload = () => {
              const input = document.createElement('input');
              input.type = 'hidden';
              input.name = 'paymentScreenshot';
              input.value = reader.result;
              form.appendChild(input);
            };
            reader.readAsDataURL(file);
          }
        } else {
          const input = document.createElement('input');
          input.type = 'hidden';
          input.name = key;
          input.value = String(value);
          form.appendChild(input);
        }
      });

      // Add the form to the document and submit it
      document.body.appendChild(form);
      form.submit();

      // Clean up after submission
      setTimeout(() => {
        if (document.body.contains(form)) {
          document.body.removeChild(form);
        }
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe);
        }
      }, 1000);

      // Assume success after a short delay
      setTimeout(() => {
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          college: '',
          year: '',
          teamName: '',
          teamSize: '4',
          members: [],
          paymentScreenshot: null,
          paymentStatus: 'pending'
        });

        // Reset form state
        setTouched({});
        setFormErrors({});

        // Reset submission state
        setIsSubmitting(false);

        // Call onSuccess callback if provided
        if (onSuccess) {
          setTimeout(() => {
            onSuccess();
          }, 3000);
        }

        // Reset form state after 5 seconds if no onSuccess callback
        if (!onSuccess) {
          setTimeout(() => {
            setIsSubmitted(false);
          }, 5000);
        }
      }, 1500);

    } catch (err) {
      setError('Failed to submit form. Please try again later.');
      console.error('Form submission error:', err);
      setIsSubmitting(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="flex justify-center mb-8">
      <div className="flex items-center space-x-4">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                currentStep >= step
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/20 text-white/60'
              }`}
            >
              {step}
            </div>
            {step < 3 && (
              <div
                className={`w-12 h-0.5 ${
                  currentStep > step ? 'bg-blue-600' : 'bg-white/20'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="glassmorphism-dark p-8 rounded-lg max-w-4xl mx-auto">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">Register for HackHertz</h3>

      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-4">
            <Check className="h-8 w-8 text-green-500" />
          </div>
          <h4 className="text-xl font-semibold text-white mb-2">Registration Successful!</h4>
          <p className="text-white/70 mb-2">Your payment is under review (Status: Pending)</p>
          <p className="text-white/50 text-sm">We'll notify you once your payment is verified and approved.</p>
        </motion.div>
      ) : (
        <>
          {renderStepIndicator()}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Team Information */}
            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center mb-4">
                  <Users className="h-5 w-5 text-blue-400 mr-2" />
                  <h4 className="text-lg font-semibold text-white">Team Information</h4>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="teamName" className="block text-white mb-2 text-sm">Team Name *</label>
                    <input
                      type="text"
                      id="teamName"
                      name="teamName"
                      value={formData.teamInfo.teamName}
                      onChange={handleTeamInfoChange}
                      onBlur={handleBlur}
                      required
                      className={`w-full bg-white/10 border ${touched.teamName && formErrors.teamName ? 'border-red-500' : 'border-white/20'} rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                      placeholder="Your team name"
                    />
                    {touched.teamName && formErrors.teamName && (
                      <p className="text-red-400 text-xs mt-1 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {formErrors.teamName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="collegeName" className="block text-white mb-2 text-sm">College/University *</label>
                    <input
                      type="text"
                      id="collegeName"
                      name="collegeName"
                      value={formData.teamInfo.collegeName}
                      onChange={handleTeamInfoChange}
                      onBlur={handleBlur}
                      required
                      className={`w-full bg-white/10 border ${touched.collegeName && formErrors.collegeName ? 'border-red-500' : 'border-white/20'} rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                      placeholder="Your institution"
                    />
                    {touched.collegeName && formErrors.collegeName && (
                      <p className="text-red-400 text-xs mt-1 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {formErrors.collegeName}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="teamSize" className="block text-white mb-2 text-sm">Team Size *</label>
                    <div className="flex gap-4">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="teamSize"
                          value="4"
                          checked={formData.teamInfo.teamSize === 4}
                          onChange={handleTeamInfoChange}
                          className="mr-2 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-white">4 Members</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="teamSize"
                          value="5"
                          checked={formData.teamInfo.teamSize === 5}
                          onChange={handleTeamInfoChange}
                          className="mr-2 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-white">5 Members</span>
                      </label>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Team Members Details */}
            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center mb-4">
                  <Users className="h-5 w-5 text-blue-400 mr-2" />
                  <h4 className="text-lg font-semibold text-white">Team Members Details</h4>
                </div>
                
                {formData.memberDetails.members.map((member, index) => (
                  <div key={index} className="bg-white/5 p-6 rounded-lg border border-white/10">
                    <h5 className="text-white font-medium mb-4">
                      {member.isLeader ? 'Team Leader' : `Member ${index + 1}`}
                    </h5>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white mb-2 text-sm">Full Name *</label>
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) => handleMemberChange(index, 'name', e.target.value)}
                          required
                          className={`w-full bg-white/10 border ${formErrors.members?.[index]?.name ? 'border-red-500' : 'border-white/20'} rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                          placeholder="Member name"
                        />
                        {formErrors.members?.[index]?.name && (
                          <p className="text-red-400 text-xs mt-1 flex items-center">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            {formErrors.members[index].name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-white mb-2 text-sm">Email Address *</label>
                        <input
                          type="email"
                          value={member.email}
                          onChange={(e) => handleMemberChange(index, 'email', e.target.value)}
                          required
                          className={`w-full bg-white/10 border ${formErrors.members?.[index]?.email ? 'border-red-500' : 'border-white/20'} rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                          placeholder="member.email@example.com"
                        />
                        {formErrors.members?.[index]?.email && (
                          <p className="text-red-400 text-xs mt-1 flex items-center">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            {formErrors.members[index].email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-white mb-2 text-sm">Phone Number *</label>
                        <input
                          type="tel"
                          value={member.phoneNumber}
                          onChange={(e) => handleMemberChange(index, 'phoneNumber', e.target.value)}
                          required
                          className={`w-full bg-white/10 border ${formErrors.members?.[index]?.phoneNumber ? 'border-red-500' : 'border-white/20'} rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                          placeholder="Phone number"
                        />
                        {formErrors.members?.[index]?.phoneNumber && (
                          <p className="text-red-400 text-xs mt-1 flex items-center">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            {formErrors.members[index].phoneNumber}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-white mb-2 text-sm">Year of Study *</label>
                        <select
                          value={member.yearOfStudy}
                          onChange={(e) => handleMemberChange(index, 'yearOfStudy', e.target.value)}
                          required
                          className={`w-full bg-white/10 border ${formErrors.members?.[index]?.yearOfStudy ? 'border-red-500' : 'border-white/20'} rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500`}
                        >
                          <option value="">Select Year</option>
                          <option value="1st Year">1st Year</option>
                          <option value="2nd Year">2nd Year</option>
                          <option value="3rd Year">3rd Year</option>
                          <option value="4th Year">4th Year</option>
                          <option value="5th Year">5th Year</option>
                          <option value="Other">Other</option>
                        </select>
                        {formErrors.members?.[index]?.yearOfStudy && (
                          <p className="text-red-400 text-xs mt-1 flex items-center">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            {formErrors.members[index].yearOfStudy}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Step 3: Payment */}
            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center mb-4">
                  <CreditCard className="h-5 w-5 text-blue-400 mr-2" />
                  <h4 className="text-lg font-semibold text-white">Payment Gateway</h4>
                </div>
                
                <div className="bg-white/5 p-6 rounded-lg border border-white/10">
                  <div className="text-center mb-6">
                    <h5 className="text-white font-medium mb-2">Registration Fee: ₹500</h5>
                    <p className="text-white/70 text-sm">Scan the QR code below to make payment</p>
                  </div>
                  
                  {/* QR Code Display */}
                  <div className="flex justify-center mb-6">
                    <QRCode value="upi://pay?pa=hackwithssit@paytm&pn=Hack%20with%20SSIT&am=500&cu=INR" size={200} />
                  </div>
                  
                  <div className="text-center mb-6">
                    <p className="text-white/70 text-sm mb-2">UPI ID: hackwithssit@paytm</p>
                    <p className="text-white/70 text-sm">Or pay to: +91 9876543210</p>
                  </div>
                  
                  {/* Payment Screenshot Upload */}
                  <div>
                    <label className="block text-white mb-2 text-sm">Upload Payment Screenshot *</label>
                    <div className="relative">
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        required
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className={`w-full bg-white/10 border ${formErrors.paymentScreenshot ? 'border-red-500' : 'border-white/20'} border-dashed rounded-md px-4 py-8 text-white hover:bg-white/20 transition-colors flex flex-col items-center justify-center`}
                      >
                        <Upload className="h-8 w-8 mb-2 text-white/60" />
                        <span className="text-sm">
                          {formData.paymentData.paymentScreenshot 
                            ? `Selected: ${formData.paymentData.paymentScreenshot.name}`
                            : 'Click to upload payment screenshot'
                          }
                        </span>
                        <span className="text-xs text-white/50 mt-1">PNG, JPG up to 5MB</span>
                      </button>
                    </div>
                    {formErrors.paymentScreenshot && (
                      <p className="text-red-400 text-xs mt-1 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {formErrors.paymentScreenshot}
                      </p>
                    )}
                  </div>
                  
                  <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-md">
                    <p className="text-yellow-400 text-xs">
                      <strong>Note:</strong> Your registration will be marked as "Pending" until payment verification. 
                      We'll update your status to "Approved" once payment is confirmed.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {error && (
              <div className="text-red-400 text-sm py-2">
                {error}
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {currentStep > 1 && (
                <motion.button
                  type="button"
                  onClick={prevStep}
                  className="px-6 py-3 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 flex items-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </motion.button>
              )}
              
              {currentStep < 3 ? (
                <motion.button
                  type="button"
                  onClick={nextStep}
                  className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-all duration-300 flex items-center ml-auto"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </motion.button>
              ) : (
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-all duration-300 flex items-center ml-auto disabled:opacity-70 disabled:cursor-not-allowed"
                  whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Registration
                    </>
                  )}
                </motion.button>
              )}
            </div>
          </form>
        </>
      )}
    </div>
  );
};