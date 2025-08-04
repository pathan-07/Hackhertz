import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check, Loader2, AlertCircle, Upload, Users, CreditCard, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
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
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold font-orbitron transition-all duration-300 ${
                currentStep >= step
                  ? 'bg-gradient-to-r from-cyberpunk-cyan to-cyberpunk-magenta text-cyberpunk-dark shadow-neon-cyan'
                  : 'bg-cyberpunk-dark/50 text-cyberpunk-muted border border-cyberpunk-muted/30'
              }`}
            >
              {currentStep > step ? <CheckCircle className="w-5 h-5" /> : step}
            </div>
            {step < 3 && (
              <div
                className={`w-16 h-0.5 transition-all duration-300 ${
                  currentStep > step 
                    ? 'bg-gradient-to-r from-cyberpunk-cyan to-cyberpunk-magenta shadow-neon-sm' 
                    : 'bg-cyberpunk-muted/30'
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
      <h3 className="text-3xl font-bold text-cyberpunk-ghost mb-6 text-center font-orbitron text-shadow-neon-cyan">
        Register for HackHertz
      </h3>

      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-8"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-cyberpunk-green/20 mb-6 shadow-neon-green animate-pulse-glow">
            <Check className="h-10 w-10 text-cyberpunk-green" />
          </div>
          <h4 className="text-2xl font-semibold text-cyberpunk-ghost mb-3 font-orbitron text-shadow-neon-green">
            Registration Successful!
          </h4>
          <p className="text-cyberpunk-muted mb-2 text-lg">Your payment is under review (Status: Pending)</p>
          <p className="text-cyberpunk-muted/70 text-sm">We'll notify you once your payment is verified and approved.</p>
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
                <div className="flex items-center mb-6">
                  <Users className="h-6 w-6 text-cyberpunk-cyan mr-3 animate-pulse-glow" />
                  <h4 className="text-xl font-semibold text-cyberpunk-ghost font-orbitron text-shadow-neon-cyan">
                    Team Information
                  </h4>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="teamName" className="block text-cyberpunk-ghost mb-3 text-sm font-medium font-orbitron">
                      Team Name *
                    </label>
                    <input
                      type="text"
                      id="teamName"
                      name="teamName"
                      value={formData.teamInfo.teamName}
                      onChange={handleTeamInfoChange}
                      onBlur={handleBlur}
                      required
                      className={`w-full bg-cyberpunk-dark/50 border-2 transition-all duration-300 rounded-lg px-4 py-3 text-cyberpunk-ghost font-inter placeholder-cyberpunk-muted/60 ${
                        touched.teamName && formErrors.teamName 
                          ? 'border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)] focus:shadow-[0_0_15px_rgba(239,68,68,0.7)]' 
                          : 'border-cyberpunk-cyan/30 focus:border-cyberpunk-cyan focus:shadow-neon-cyan'
                      } focus:outline-none backdrop-blur-sm`}
                      placeholder="Enter your team name"
                    />
                    {touched.teamName && formErrors.teamName && (
                      <motion.p 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-xs mt-2 flex items-center font-medium"
                      >
                        <AlertCircle className="h-4 w-4 mr-1 animate-pulse" />
                        {formErrors.teamName}
                      </motion.p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="collegeName" className="block text-cyberpunk-ghost mb-3 text-sm font-medium font-orbitron">
                      College/University *
                    </label>
                    <input
                      type="text"
                      id="collegeName"
                      name="collegeName"
                      value={formData.teamInfo.collegeName}
                      onChange={handleTeamInfoChange}
                      onBlur={handleBlur}
                      required
                      className={`w-full bg-cyberpunk-dark/50 border-2 transition-all duration-300 rounded-lg px-4 py-3 text-cyberpunk-ghost font-inter placeholder-cyberpunk-muted/60 ${
                        touched.collegeName && formErrors.collegeName 
                          ? 'border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)] focus:shadow-[0_0_15px_rgba(239,68,68,0.7)]' 
                          : 'border-cyberpunk-magenta/30 focus:border-cyberpunk-magenta focus:shadow-neon-magenta'
                      } focus:outline-none backdrop-blur-sm`}
                      placeholder="Enter your institution name"
                    />
                    {touched.collegeName && formErrors.collegeName && (
                      <motion.p 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-xs mt-2 flex items-center font-medium"
                      >
                        <AlertCircle className="h-4 w-4 mr-1 animate-pulse" />
                        {formErrors.collegeName}
                      </motion.p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="teamSize" className="block text-cyberpunk-ghost mb-4 text-sm font-medium font-orbitron">
                      Team Size *
                    </label>
                    <div className="flex gap-6">
                      <label className="flex items-center cursor-pointer group">
                        <div className="relative">
                          <input
                            type="radio"
                            name="teamSize"
                            value="4"
                            checked={formData.teamInfo.teamSize === 4}
                            onChange={handleTeamInfoChange}
                            className="sr-only"
                          />
                          <div className={`w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                            formData.teamInfo.teamSize === 4 
                              ? 'border-cyberpunk-cyan bg-cyberpunk-cyan shadow-neon-cyan' 
                              : 'border-cyberpunk-muted/50 group-hover:border-cyberpunk-cyan/70'
                          }`}>
                            {formData.teamInfo.teamSize === 4 && (
                              <div className="w-2 h-2 bg-cyberpunk-dark rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                            )}
                          </div>
                        </div>
                        <span className="text-cyberpunk-ghost ml-3 font-inter group-hover:text-cyberpunk-cyan transition-colors duration-300">
                          4 Members
                        </span>
                      </label>
                      <label className="flex items-center cursor-pointer group">
                        <div className="relative">
                          <input
                            type="radio"
                            name="teamSize"
                            value="5"
                            checked={formData.teamInfo.teamSize === 5}
                            onChange={handleTeamInfoChange}
                            className="sr-only"
                          />
                          <div className={`w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                            formData.teamInfo.teamSize === 5 
                              ? 'border-cyberpunk-cyan bg-cyberpunk-cyan shadow-neon-cyan' 
                              : 'border-cyberpunk-muted/50 group-hover:border-cyberpunk-cyan/70'
                          }`}>
                            {formData.teamInfo.teamSize === 5 && (
                              <div className="w-2 h-2 bg-cyberpunk-dark rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                            )}
                          </div>
                        </div>
                        <span className="text-cyberpunk-ghost ml-3 font-inter group-hover:text-cyberpunk-cyan transition-colors duration-300">
                          5 Members
                        </span>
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
                <div className="flex items-center mb-6">
                  <Users className="h-6 w-6 text-cyberpunk-magenta mr-3 animate-pulse-glow" />
                  <h4 className="text-xl font-semibold text-cyberpunk-ghost font-orbitron text-shadow-neon-magenta">
                    Team Members Details
                  </h4>
                </div>
                
                {formData.memberDetails.members.map((member, index) => (
                  <div key={index} className="glass-card-blue p-6 mb-4">
                    <h5 className="text-cyberpunk-ghost font-semibold mb-4 font-orbitron text-shadow-neon-blue flex items-center">
                      {member.isLeader ? (
                        <>
                          <div className="w-2 h-2 bg-cyberpunk-cyan rounded-full mr-2 animate-pulse-glow" />
                          Team Leader
                        </>
                      ) : (
                        <>
                          <div className="w-2 h-2 bg-cyberpunk-blue rounded-full mr-2" />
                          Member {index + 1}
                        </>
                      )}
                    </h5>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-cyberpunk-ghost mb-2 text-sm font-medium font-orbitron">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) => handleMemberChange(index, 'name', e.target.value)}
                          required
                          className={`w-full bg-cyberpunk-dark/30 border-2 transition-all duration-300 rounded-lg px-4 py-3 text-cyberpunk-ghost font-inter placeholder-cyberpunk-muted/60 ${
                            formErrors.members?.[index]?.name 
                              ? 'border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)] focus:shadow-[0_0_15px_rgba(239,68,68,0.7)]' 
                              : 'border-cyberpunk-blue/30 focus:border-cyberpunk-blue focus:shadow-neon-blue'
                          } focus:outline-none backdrop-blur-sm`}
                          placeholder="Enter full name"
                        />
                        {formErrors.members?.[index]?.name && (
                          <motion.p 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-xs mt-2 flex items-center font-medium"
                          >
                            <AlertCircle className="h-4 w-4 mr-1 animate-pulse" />
                            {formErrors.members[index].name}
                          </motion.p>
                        )}
                      </div>

                      <div>
                        <label className="block text-cyberpunk-ghost mb-2 text-sm font-medium font-orbitron">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={member.email}
                          onChange={(e) => handleMemberChange(index, 'email', e.target.value)}
                          required
                          className={`w-full bg-cyberpunk-dark/30 border-2 transition-all duration-300 rounded-lg px-4 py-3 text-cyberpunk-ghost font-inter placeholder-cyberpunk-muted/60 ${
                            formErrors.members?.[index]?.email 
                              ? 'border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)] focus:shadow-[0_0_15px_rgba(239,68,68,0.7)]' 
                              : 'border-cyberpunk-green/30 focus:border-cyberpunk-green focus:shadow-neon-green'
                          } focus:outline-none backdrop-blur-sm`}
                          placeholder="member@example.com"
                        />
                        {formErrors.members?.[index]?.email && (
                          <motion.p 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-xs mt-2 flex items-center font-medium"
                          >
                            <AlertCircle className="h-4 w-4 mr-1 animate-pulse" />
                            {formErrors.members[index].email}
                          </motion.p>
                        )}
                      </div>

                      <div>
                        <label className="block text-cyberpunk-ghost mb-2 text-sm font-medium font-orbitron">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={member.phoneNumber}
                          onChange={(e) => handleMemberChange(index, 'phoneNumber', e.target.value)}
                          required
                          className={`w-full bg-cyberpunk-dark/30 border-2 transition-all duration-300 rounded-lg px-4 py-3 text-cyberpunk-ghost font-inter placeholder-cyberpunk-muted/60 ${
                            formErrors.members?.[index]?.phoneNumber 
                              ? 'border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)] focus:shadow-[0_0_15px_rgba(239,68,68,0.7)]' 
                              : 'border-cyberpunk-cyan/30 focus:border-cyberpunk-cyan focus:shadow-neon-cyan'
                          } focus:outline-none backdrop-blur-sm`}
                          placeholder="+91 9876543210"
                        />
                        {formErrors.members?.[index]?.phoneNumber && (
                          <motion.p 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-xs mt-2 flex items-center font-medium"
                          >
                            <AlertCircle className="h-4 w-4 mr-1 animate-pulse" />
                            {formErrors.members[index].phoneNumber}
                          </motion.p>
                        )}
                      </div>

                      <div>
                        <label className="block text-cyberpunk-ghost mb-2 text-sm font-medium font-orbitron">
                          Year of Study *
                        </label>
                        <select
                          value={member.yearOfStudy}
                          onChange={(e) => handleMemberChange(index, 'yearOfStudy', e.target.value)}
                          required
                          className={`w-full bg-cyberpunk-dark/30 border-2 transition-all duration-300 rounded-lg px-4 py-3 text-cyberpunk-ghost font-inter ${
                            formErrors.members?.[index]?.yearOfStudy 
                              ? 'border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)] focus:shadow-[0_0_15px_rgba(239,68,68,0.7)]' 
                              : 'border-cyberpunk-magenta/30 focus:border-cyberpunk-magenta focus:shadow-neon-magenta'
                          } focus:outline-none backdrop-blur-sm`}
                        >
                          <option value="" className="bg-cyberpunk-dark text-cyberpunk-muted">Select Year</option>
                          <option value="1st Year" className="bg-cyberpunk-dark text-cyberpunk-ghost">1st Year</option>
                          <option value="2nd Year" className="bg-cyberpunk-dark text-cyberpunk-ghost">2nd Year</option>
                          <option value="3rd Year" className="bg-cyberpunk-dark text-cyberpunk-ghost">3rd Year</option>
                          <option value="4th Year" className="bg-cyberpunk-dark text-cyberpunk-ghost">4th Year</option>
                          <option value="5th Year" className="bg-cyberpunk-dark text-cyberpunk-ghost">5th Year</option>
                          <option value="Other" className="bg-cyberpunk-dark text-cyberpunk-ghost">Other</option>
                        </select>
                        {formErrors.members?.[index]?.yearOfStudy && (
                          <motion.p 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-xs mt-2 flex items-center font-medium"
                          >
                            <AlertCircle className="h-4 w-4 mr-1 animate-pulse" />
                            {formErrors.members[index].yearOfStudy}
                          </motion.p>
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
                <div className="flex items-center mb-6">
                  <CreditCard className="h-6 w-6 text-cyberpunk-green mr-3 animate-pulse-glow" />
                  <h4 className="text-xl font-semibold text-cyberpunk-ghost font-orbitron text-shadow-neon-green">
                    Payment Gateway
                  </h4>
                </div>
                
                <div className="glass-card-green p-6">
                  <div className="text-center mb-6">
                    <h5 className="text-cyberpunk-ghost font-semibold mb-3 text-xl font-orbitron text-shadow-neon-green">
                      Registration Fee: ₹500
                    </h5>
                    <p className="text-cyberpunk-muted text-sm font-inter">Scan the QR code below to make payment</p>
                  </div>
                  
                  {/* QR Code Display */}
                  <div className="flex justify-center mb-6">
                    <QRCode value="upi://pay?pa=hackwithssit@paytm&pn=Hack%20with%20SSIT&am=500&cu=INR" size={200} />
                  </div>
                  
                  <div className="text-center mb-6">
                    <p className="text-cyberpunk-muted text-sm mb-2 font-mono">
                      UPI ID: <span className="text-cyberpunk-cyan font-semibold">hackwithssit@paytm</span>
                    </p>
                    <p className="text-cyberpunk-muted text-sm font-mono">
                      Or pay to: <span className="text-cyberpunk-green font-semibold">+91 9876543210</span>
                    </p>
                  </div>
                  
                  {/* Payment Screenshot Upload */}
                  <div>
                    <label className="block text-cyberpunk-ghost mb-3 text-sm font-medium font-orbitron">
                      Upload Payment Screenshot *
                    </label>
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
                        className={`w-full bg-cyberpunk-dark/30 border-2 border-dashed transition-all duration-300 rounded-lg px-4 py-8 text-cyberpunk-ghost hover:bg-cyberpunk-dark/50 flex flex-col items-center justify-center group ${
                          formErrors.paymentScreenshot 
                            ? 'border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' 
                            : 'border-cyberpunk-blue/30 hover:border-cyberpunk-blue hover:shadow-neon-blue'
                        }`}
                      >
                        <Upload className={`h-10 w-10 mb-3 transition-all duration-300 ${
                          formData.paymentData.paymentScreenshot 
                            ? 'text-cyberpunk-green animate-pulse-glow' 
                            : 'text-cyberpunk-muted group-hover:text-cyberpunk-blue'
                        }`} />
                        <span className="text-sm font-inter font-medium">
                          {formData.paymentData.paymentScreenshot 
                            ? `✓ Selected: ${formData.paymentData.paymentScreenshot.name}`
                            : 'Click to upload payment screenshot'
                          }
                        </span>
                        <span className="text-xs text-cyberpunk-muted mt-2 font-mono">PNG, JPG up to 5MB</span>
                      </button>
                    </div>
                    {formErrors.paymentScreenshot && (
                      <motion.p 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-xs mt-2 flex items-center font-medium"
                      >
                        <AlertCircle className="h-4 w-4 mr-1 animate-pulse" />
                        {formErrors.paymentScreenshot}
                      </motion.p>
                    )}
                  </div>
                  
                  <div className="mt-6 p-4 bg-cyberpunk-blue/10 border border-cyberpunk-blue/30 rounded-lg backdrop-blur-sm">
                    <p className="text-cyberpunk-blue text-sm font-inter">
                      <strong className="font-orbitron">Note:</strong> Your registration will be marked as "Pending" until payment verification. 
                      We'll update your status to "Approved" once payment is confirmed.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-6"
              >
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-red-400 mr-2 animate-pulse" />
                  <span className="text-red-400 text-sm font-medium font-inter">{error}</span>
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {currentStep > 1 && (
                <motion.button
                  type="button"
                  onClick={prevStep}
                  className="px-8 py-4 bg-cyberpunk-dark/50 border-2 border-cyberpunk-muted/30 text-cyberpunk-ghost font-semibold rounded-lg hover:border-cyberpunk-cyan hover:shadow-neon-cyan transition-all duration-300 flex items-center font-orbitron backdrop-blur-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Previous
                </motion.button>
              )}
              
              {currentStep < 3 ? (
                <motion.button
                  type="button"
                  onClick={nextStep}
                  className="px-8 py-4 bg-gradient-to-r from-cyberpunk-cyan to-cyberpunk-magenta text-cyberpunk-dark font-bold rounded-lg hover:shadow-neon-lg transition-all duration-300 flex items-center ml-auto font-orbitron"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Next
                  <ArrowRight className="h-5 w-5 ml-2" />
                </motion.button>
              ) : (
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-10 py-4 bg-gradient-to-r from-cyberpunk-green to-cyberpunk-cyan text-cyberpunk-dark font-bold rounded-lg hover:shadow-neon-lg transition-all duration-300 flex items-center ml-auto disabled:opacity-50 disabled:cursor-not-allowed font-orbitron"
                  whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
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