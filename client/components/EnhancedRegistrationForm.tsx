import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertCircle, Upload, Users, CreditCard, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { CyberpunkButton } from './CyberpunkButton';
import { CyberpunkLoader } from './CyberpunkLoader';
import { CyberpunkSkeleton } from './CyberpunkSkeleton';
import { CyberpunkTransition } from './CyberpunkTransition';
import { CyberpunkRipple, useCyberpunkHover } from './CyberpunkMicroInteractions';
import { useDeviceCapabilities } from './ResponsiveCyberpunkWrapper';

interface FormData {
  teamInfo: {
    teamName: string;
    collegeName: string;
    teamSize: number;
  };
  memberDetails: {
    members: Array<{
      name: string;
      email: string;
      phone: string;
      role: string;
    }>;
  };
  paymentData: {
    paymentScreenshot: File | null;
  };
}

interface EnhancedRegistrationFormProps {
  onSuccess?: () => void;
}

export const EnhancedRegistrationForm: React.FC<EnhancedRegistrationFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<FormData>({
    teamInfo: {
      teamName: '',
      collegeName: '',
      teamSize: 4
    },
    memberDetails: {
      members: []
    },
    paymentData: {
      paymentScreenshot: null
    }
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [loadingSteps, setLoadingSteps] = useState<Record<number, boolean>>({});
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const deviceCapabilities = useDeviceCapabilities();
  const { isHovered: isFormHovered, hoverProps } = useCyberpunkHover('cyan');

  const steps = [
    { id: 1, title: 'Team Info', icon: Users, color: 'cyan' as const },
    { id: 2, title: 'Members', icon: Users, color: 'magenta' as const },
    { id: 3, title: 'Payment', icon: CreditCard, color: 'blue' as const }
  ];

  const validateStep = async (step: number): Promise<boolean> => {
    setIsValidating(true);
    setLoadingSteps(prev => ({ ...prev, [step]: true }));
    
    // Simulate validation delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    let isValid = true;
    const errors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.teamInfo.teamName.trim()) {
        errors.teamName = 'Team name is required';
        isValid = false;
      }
      if (!formData.teamInfo.collegeName.trim()) {
        errors.collegeName = 'College name is required';
        isValid = false;
      }
    }

    if (step === 2) {
      if (formData.memberDetails.members.length !== formData.teamInfo.teamSize) {
        errors.members = 'Please add all team members';
        isValid = false;
      }
    }

    if (step === 3) {
      if (!formData.paymentData.paymentScreenshot) {
        errors.payment = 'Payment screenshot is required';
        isValid = false;
      }
    }

    setFormErrors(errors);
    setIsValidating(false);
    setLoadingSteps(prev => ({ ...prev, [step]: false }));
    
    return isValid;
  };

  const handleNext = async () => {
    const isValid = await validateStep(currentStep);
    if (isValid && currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      setIsSubmitted(true);
      if (onSuccess) {
        setTimeout(onSuccess, 1500);
      }
    } catch (err) {
      setError('Failed to submit registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTeamInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
  };

  const addMember = () => {
    setFormData(prev => ({
      ...prev,
      memberDetails: {
        members: [
          ...prev.memberDetails.members,
          { name: '', email: '', phone: '', role: 'Member' }
        ]
      }
    }));
  };

  const updateMember = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      memberDetails: {
        members: prev.memberDetails.members.map((member, i) =>
          i === index ? { ...member, [field]: value } : member
        )
      }
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        paymentData: {
          paymentScreenshot: file
        }
      }));
      
      if (formErrors.payment) {
        setFormErrors(prev => ({ ...prev, payment: undefined }));
      }
    }
  };

  if (isSubmitted) {
    return (
      <CyberpunkTransition show={true} variant="scale">
        <div className="glassmorphism p-8 text-center space-y-6 max-w-md mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <CheckCircle className="w-16 h-16 text-cyberpunk-green mx-auto mb-4" />
          </motion.div>
          <h2 className="text-2xl font-orbitron font-bold text-cyberpunk-green">
            Registration Complete!
          </h2>
          <p className="text-cyberpunk-ghost/80">
            Your team has been successfully registered for HackHertz.
          </p>
        </div>
      </CyberpunkTransition>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <motion.div
                className={`
                  relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300
                  ${currentStep >= step.id 
                    ? `bg-cyberpunk-${step.color} border-cyberpunk-${step.color} text-cyberpunk-dark` 
                    : `border-cyberpunk-${step.color}/30 text-cyberpunk-${step.color}`
                  }
                  ${loadingSteps[step.id] ? 'animate-pulse-glow' : ''}
                `}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {loadingSteps[step.id] ? (
                  <CyberpunkLoader size="sm" color={step.color} variant="dots" />
                ) : currentStep > step.id ? (
                  <Check className="w-6 h-6" />
                ) : (
                  <step.icon className="w-6 h-6" />
                )}
              </motion.div>
              
              {index < steps.length - 1 && (
                <div className={`
                  w-24 h-1 mx-4 rounded-full transition-all duration-500
                  ${currentStep > step.id 
                    ? `bg-cyberpunk-${step.color}` 
                    : `bg-cyberpunk-${step.color}/20`
                  }
                `} />
              )}
            </div>
          ))}
        </div>
        
        <div className="flex justify-between mt-4">
          {steps.map((step) => (
            <div key={step.id} className="text-center">
              <p className={`
                text-sm font-orbitron
                ${currentStep >= step.id ? `text-cyberpunk-${step.color}` : 'text-cyberpunk-muted'}
              `}>
                {step.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <motion.div
        className="glassmorphism p-8 space-y-6"
        {...hoverProps}
      >
        <AnimatePresence mode="wait">
          {/* Step 1: Team Information */}
          {currentStep === 1 && (
            <CyberpunkTransition show={true} variant="slide" direction="right">
              <div className="space-y-6">
                <h2 className="text-2xl font-orbitron font-bold text-cyberpunk-cyan">
                  Team Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-orbitron text-cyberpunk-ghost">
                      Team Name *
                    </label>
                    <input
                      type="text"
                      name="teamName"
                      value={formData.teamInfo.teamName}
                      onChange={handleTeamInfoChange}
                      className="w-full px-4 py-3 bg-cyberpunk-dark/50 border border-cyberpunk-cyan/30 rounded-lg text-cyberpunk-ghost placeholder-cyberpunk-muted focus:border-cyberpunk-cyan focus:outline-none focus:ring-2 focus:ring-cyberpunk-cyan/20 transition-all duration-300"
                      placeholder="Enter your team name"
                    />
                    {formErrors.teamName && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-sm flex items-center"
                      >
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {formErrors.teamName}
                      </motion.p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-orbitron text-cyberpunk-ghost">
                      College Name *
                    </label>
                    <input
                      type="text"
                      name="collegeName"
                      value={formData.teamInfo.collegeName}
                      onChange={handleTeamInfoChange}
                      className="w-full px-4 py-3 bg-cyberpunk-dark/50 border border-cyberpunk-cyan/30 rounded-lg text-cyberpunk-ghost placeholder-cyberpunk-muted focus:border-cyberpunk-cyan focus:outline-none focus:ring-2 focus:ring-cyberpunk-cyan/20 transition-all duration-300"
                      placeholder="Enter your college name"
                    />
                    {formErrors.collegeName && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-sm flex items-center"
                      >
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {formErrors.collegeName}
                      </motion.p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-orbitron text-cyberpunk-ghost">
                      Team Size
                    </label>
                    <select
                      name="teamSize"
                      value={formData.teamInfo.teamSize}
                      onChange={handleTeamInfoChange}
                      className="w-full px-4 py-3 bg-cyberpunk-dark/50 border border-cyberpunk-cyan/30 rounded-lg text-cyberpunk-ghost focus:border-cyberpunk-cyan focus:outline-none focus:ring-2 focus:ring-cyberpunk-cyan/20 transition-all duration-300"
                    >
                      {[1, 2, 3, 4].map(size => (
                        <option key={size} value={size}>{size} Member{size > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </CyberpunkTransition>
          )}

          {/* Step 2: Member Details */}
          {currentStep === 2 && (
            <CyberpunkTransition show={true} variant="slide" direction="left">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-orbitron font-bold text-cyberpunk-magenta">
                    Team Members
                  </h2>
                  <CyberpunkButton
                    onClick={addMember}
                    variant="secondary"
                    color="magenta"
                    size="sm"
                    disabled={formData.memberDetails.members.length >= formData.teamInfo.teamSize}
                  >
                    Add Member
                  </CyberpunkButton>
                </div>

                <div className="space-y-4">
                  {formData.memberDetails.members.length === 0 ? (
                    <div className="space-y-4">
                      {Array.from({ length: formData.teamInfo.teamSize }).map((_, index) => (
                        <CyberpunkSkeleton
                          key={index}
                          variant="custom"
                          height="120px"
                          color="magenta"
                          className="rounded-lg"
                        />
                      ))}
                    </div>
                  ) : (
                    formData.memberDetails.members.map((member, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glassmorphism-dark p-4 rounded-lg space-y-4"
                      >
                        <h3 className="text-lg font-orbitron text-cyberpunk-magenta">
                          Member {index + 1}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input
                            type="text"
                            placeholder="Full Name"
                            value={member.name}
                            onChange={(e) => updateMember(index, 'name', e.target.value)}
                            className="px-4 py-2 bg-cyberpunk-dark/50 border border-cyberpunk-magenta/30 rounded-lg text-cyberpunk-ghost placeholder-cyberpunk-muted focus:border-cyberpunk-magenta focus:outline-none transition-all duration-300"
                          />
                          <input
                            type="email"
                            placeholder="Email"
                            value={member.email}
                            onChange={(e) => updateMember(index, 'email', e.target.value)}
                            className="px-4 py-2 bg-cyberpunk-dark/50 border border-cyberpunk-magenta/30 rounded-lg text-cyberpunk-ghost placeholder-cyberpunk-muted focus:border-cyberpunk-magenta focus:outline-none transition-all duration-300"
                          />
                          <input
                            type="tel"
                            placeholder="Phone"
                            value={member.phone}
                            onChange={(e) => updateMember(index, 'phone', e.target.value)}
                            className="px-4 py-2 bg-cyberpunk-dark/50 border border-cyberpunk-magenta/30 rounded-lg text-cyberpunk-ghost placeholder-cyberpunk-muted focus:border-cyberpunk-magenta focus:outline-none transition-all duration-300"
                          />
                          <select
                            value={member.role}
                            onChange={(e) => updateMember(index, 'role', e.target.value)}
                            className="px-4 py-2 bg-cyberpunk-dark/50 border border-cyberpunk-magenta/30 rounded-lg text-cyberpunk-ghost focus:border-cyberpunk-magenta focus:outline-none transition-all duration-300"
                          >
                            <option value="Member">Member</option>
                            <option value="Leader">Team Leader</option>
                            <option value="Developer">Developer</option>
                            <option value="Designer">Designer</option>
                          </select>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>

                {formErrors.members && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm flex items-center"
                  >
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {formErrors.members}
                  </motion.p>
                )}
              </div>
            </CyberpunkTransition>
          )}

          {/* Step 3: Payment */}
          {currentStep === 3 && (
            <CyberpunkTransition show={true} variant="scale">
              <div className="space-y-6">
                <h2 className="text-2xl font-orbitron font-bold text-cyberpunk-blue">
                  Payment Information
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-lg font-orbitron text-cyberpunk-blue">
                      Upload Payment Screenshot
                    </h3>
                    
                    <CyberpunkRipple color="blue">
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="glassmorphism-blue p-8 rounded-lg border-2 border-dashed border-cyberpunk-blue/30 text-center cursor-pointer hover:border-cyberpunk-blue/60 transition-all duration-300"
                      >
                        <Upload className="w-12 h-12 text-cyberpunk-blue mx-auto mb-4" />
                        <p className="text-cyberpunk-ghost mb-2">
                          {formData.paymentData.paymentScreenshot 
                            ? formData.paymentData.paymentScreenshot.name
                            : 'Click to upload payment screenshot'
                          }
                        </p>
                        <p className="text-cyberpunk-muted text-sm">
                          PNG, JPG up to 10MB
                        </p>
                      </div>
                    </CyberpunkRipple>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />

                    {formErrors.payment && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-sm flex items-center"
                      >
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {formErrors.payment}
                      </motion.p>
                    )}
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-orbitron text-cyberpunk-blue">
                      Payment Details
                    </h3>
                    <div className="glassmorphism-blue p-6 rounded-lg space-y-4">
                      <div className="flex justify-between">
                        <span className="text-cyberpunk-ghost">Registration Fee:</span>
                        <span className="text-cyberpunk-blue font-bold">₹500</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-cyberpunk-ghost">Team Size:</span>
                        <span className="text-cyberpunk-blue">{formData.teamInfo.teamSize} members</span>
                      </div>
                      <div className="border-t border-cyberpunk-blue/30 pt-4">
                        <div className="flex justify-between text-lg font-bold">
                          <span className="text-cyberpunk-ghost">Total:</span>
                          <span className="text-cyberpunk-blue">₹500</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CyberpunkTransition>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6 border-t border-cyberpunk-cyan/20">
          <CyberpunkButton
            onClick={handlePrevious}
            variant="secondary"
            color="cyan"
            disabled={currentStep === 1}
            icon={<ArrowLeft className="w-4 h-4" />}
          >
            Previous
          </CyberpunkButton>

          {currentStep < 3 ? (
            <CyberpunkButton
              onClick={handleNext}
              color="cyan"
              loading={isValidating}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              {isValidating ? 'Validating...' : 'Next'}
            </CyberpunkButton>
          ) : (
            <CyberpunkButton
              onClick={handleSubmit}
              color="green"
              loading={isSubmitting}
              icon={<CheckCircle className="w-4 h-4" />}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Registration'}
            </CyberpunkButton>
          )}
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 flex items-center text-red-400"
          >
            <AlertCircle className="w-5 h-5 mr-2" />
            {error}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};