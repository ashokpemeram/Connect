import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';
import { Settings, Save, MapPin } from 'lucide-react';

const CustomerSettings = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || 'Julianne Davenport');
  const [email, setEmail] = useState(user?.email || 'julianne.d@gmail.com');
  const [phone, setPhone] = useState('+1 (555) 234-5678');
  
  // Toast notifications
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setToastMsg('Settings saved successfully inside system cache.');
    setToastOpen(true);
  };

  return (
    <div className="space-y-lg animate-in fade-in duration-300 text-left">
      {/* Header */}
      <div className="border-b border-outline-variant pb-md select-none">
        <h2 className="font-sans font-extrabold text-headline-xl text-primary leading-none">
          Profile Settings
        </h2>
        <p className="text-body-sm text-on-surface-variant mt-1">
          Configure personal client information and notifications options.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Form fields */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm">
          <h4 className="font-sans font-bold text-headline-md text-primary mb-lg flex items-center gap-xs select-none">
            <Settings className="h-5 w-5 text-accent" />
            General Parameters
          </h4>

          <form onSubmit={handleSave} className="space-y-md text-body-sm font-medium">
            <div className="space-y-xs">
              <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                Full Name
              </label>
              <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-md">
              <div className="space-y-xs">
                <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                  Contact Email
                </label>
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm"
                />
              </div>

              <div className="space-y-xs">
                <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                  Phone Number
                </label>
                <input 
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm"
                />
              </div>
            </div>

            <div className="pt-md border-t border-outline-variant flex justify-end select-none">
              <Button variant="primary" size="sm" type="submit" icon={Save}>
                Save Profile Settings
              </Button>
            </div>
          </form>
        </div>

        {/* Info panel */}
        <div className="space-y-lg select-none text-xs">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm space-y-md">
            <h4 className="font-sans font-bold text-headline-md text-primary uppercase text-[11px] tracking-wider border-b border-outline-variant pb-sm">
              My Service Location
            </h4>
            <div className="flex gap-sm">
              <MapPin className="h-4.5 w-4.5 text-primary mt-0.5" />
              <div>
                <p className="font-bold text-primary">Downtown Core Region</p>
                <p className="text-on-surface-variant/70 mt-0.5 leading-relaxed">Junction splitter #441 terminal node. Service dispatches assigned to Alex Rivera.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast notifications */}
      <Toast isOpen={toastOpen} onClose={() => setToastOpen(false)} message={toastMsg} title="System Configuration" />
    </div>
  );
};

export default CustomerSettings;
