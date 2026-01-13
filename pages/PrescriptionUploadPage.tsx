
import React, { useState } from 'react';
import { 
  UploadCloud, 
  FileText, 
  User, 
  Phone, 
  CheckCircle2, 
  Loader2,
  X,
  AlertCircle
} from 'lucide-react';

const PrescriptionUploadPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    notes: ''
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="bg-white p-12 rounded-[40px] shadow-2xl border border-slate-100 text-center max-w-md w-full animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="h-14 w-14 text-emerald-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4 heading-font">Submission Successful!</h2>
          <p className="text-slate-600 mb-10 leading-relaxed">
            Your prescription has been securely uploaded. Our partner pharmacies will review it and contact you via phone shortly.
          </p>
          <button 
            onClick={() => window.location.hash = '#/'}
            className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg active:scale-95"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4 heading-font">Upload Prescription</h1>
          <p className="text-slate-500 max-w-lg mx-auto">
            Attach a clear photo of your doctor's prescription. We'll find pharmacies that have your items in stock.
          </p>
        </div>

        <div className="bg-white rounded-[40px] shadow-xl border border-slate-100 overflow-hidden">
          <div className="bg-emerald-900 p-8 text-white relative">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-800 rounded-2xl">
                <FileText className="h-6 w-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-bold text-lg heading-font">Quick Checkout</h3>
                <p className="text-xs opacity-70">Save time by skipping the search</p>
              </div>
            </div>
            {/* Visual element */}
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <UploadCloud className="h-24 w-24" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-10 space-y-8">
            {/* File Upload Area */}
            <div 
              className={`relative border-2 border-dashed rounded-3xl p-10 transition-all text-center group ${file ? 'border-emerald-500 bg-emerald-50/30' : 'border-slate-200 hover:border-emerald-400 hover:bg-slate-50'}`}
            >
              <input 
                type="file" 
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                required={!file}
              />
              
              {file ? (
                <div className="flex flex-col items-center">
                  <div className="bg-emerald-600 p-4 rounded-2xl text-white shadow-lg mb-4">
                    <FileText className="h-10 w-10" />
                  </div>
                  <p className="font-bold text-slate-900 mb-1">{file.name}</p>
                  <p className="text-xs text-slate-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                  <button 
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setFile(null); }}
                    className="mt-4 text-xs font-bold text-red-500 hover:underline flex items-center gap-1 z-20"
                  >
                    <X className="h-3 w-3" /> Remove File
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="bg-slate-100 p-4 rounded-2xl text-slate-400 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors mb-4">
                    <UploadCloud className="h-10 w-10" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">Drag & Drop or Click</h4>
                  <p className="text-sm text-slate-500">Supports JPEG, PNG, or PDF up to 10MB</p>
                </div>
              )}
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <User className="h-4 w-4 text-emerald-600" /> Full Name
                </label>
                <input 
                  type="text" 
                  placeholder="e.g., John Doe"
                  className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-emerald-500 text-slate-900 font-medium"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <Phone className="h-4 w-4 text-emerald-600" /> Phone Number
                </label>
                <input 
                  type="tel" 
                  placeholder="+94 7X XXX XXXX"
                  className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-emerald-500 text-slate-900 font-medium"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-slate-700">Special Instructions (Optional)</label>
                <textarea 
                  placeholder="Any additional information for the pharmacist..."
                  rows={4}
                  className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-emerald-500 text-slate-900 font-medium resize-none"
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                ></textarea>
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-4">
              <AlertCircle className="h-6 w-6 text-blue-500 flex-shrink-0" />
              <p className="text-xs text-blue-700 leading-relaxed font-medium">
                Your privacy is our priority. Prescriptions are encrypted and only shared with verified partner pharmacies for processing your request.
              </p>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-5 rounded-2xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-3 ${isSubmitting ? 'bg-slate-200 text-slate-500' : 'bg-emerald-600 text-white hover:bg-emerald-700 active:scale-[0.98]'}`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-6 w-6 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  Submit Prescription
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PrescriptionUploadPage;
