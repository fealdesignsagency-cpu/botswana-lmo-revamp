import React, { useState } from 'react';
import { User, Mail, Calendar, Flag, Hash, Briefcase, Building, MapPin, Phone, CheckCircle, ArrowRight } from 'lucide-react';

const Register = () => {
    // 1. STATE: Track which form to show ('seeker' or 'employer')
    const [accountType, setAccountType] = useState('seeker');

    // State for Job Seeker Form
    const [seekerData, setSeekerData] = useState({
        firstName: '', lastName: '', dob: '', nationality: 'citizen', idNumber: '', email: '', password: ''
    });

    // State for Employer Form (Based on your screenshot)
    const [employerData, setEmployerData] = useState({
        contactFirstName: '', contactLastName: '',
        companyName: '', companyRegNumber: '',
        industry: '', phone: '', email: ''
    });

    // Handle Input Changes (Generic handler for both)
    const handleChange = (e, type) => {
        const { name, value } = e.target;
        if (type === 'seeker') {
            // Logic for Omang limitation (9 digits)
            if (name === 'idNumber' && seekerData.nationality === 'citizen') {
                if (!/^\d*$/.test(value)) return;
                if (value.length > 9) return;
            }
            setSeekerData({ ...seekerData, [name]: value });
        } else {
            setEmployerData({ ...employerData, [name]: value });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">

            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="text-center text-3xl font-extrabold text-gray-900">
                    Create an Account
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Join the National Labour Database
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
                <div className="bg-white py-8 px-4 shadow-xl sm:rounded-lg sm:px-10 border border-gray-100">

                    {/* 2. THE BIG TOGGLE: Job Seeker vs Employer */}
                    <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-xl mb-8">
                        <button
                            onClick={() => setAccountType('seeker')}
                            className={`flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-lg transition-all ${accountType === 'seeker'
                                    ? 'bg-white text-lmo-blue shadow-md'
                                    : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <User size={18} />
                            Job Seeker
                        </button>
                        <button
                            onClick={() => setAccountType('employer')}
                            className={`flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-lg transition-all ${accountType === 'employer'
                                    ? 'bg-white text-lmo-blue shadow-md'
                                    : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <Building size={18} />
                            Employer
                        </button>
                    </div>

                    {/* ================= JOB SEEKER FORM ================= */}
                    {accountType === 'seeker' && (
                        <form className="space-y-6 animate-fadeIn">
                            {/* Nationality Toggle (Micro-interaction) */}
                            <div className="flex justify-center mb-6">
                                <div className="inline-flex bg-gray-50 rounded-lg p-1 border border-gray-200">
                                    <button
                                        type="button"
                                        onClick={() => setSeekerData({ ...seekerData, nationality: 'citizen', idNumber: '' })}
                                        className={`px-4 py-1.5 text-xs font-bold rounded-md transition ${seekerData.nationality === 'citizen' ? 'bg-lmo-blue text-white shadow-sm' : 'text-gray-500'}`}
                                    >
                                        Botswana Citizen
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSeekerData({ ...seekerData, nationality: 'non-citizen', idNumber: '' })}
                                        className={`px-4 py-1.5 text-xs font-bold rounded-md transition ${seekerData.nationality === 'non-citizen' ? 'bg-lmo-blue text-white shadow-sm' : 'text-gray-500'}`}
                                    >
                                        Non-Citizen
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputGroup icon={<User />} name="firstName" label="First Name" placeholder="Thabo" onChange={(e) => handleChange(e, 'seeker')} />
                                <InputGroup icon={<User />} name="lastName" label="Last Name" placeholder="Molefe" onChange={(e) => handleChange(e, 'seeker')} />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputGroup icon={<Calendar />} type="date" name="dob" label="Date of Birth" onChange={(e) => handleChange(e, 'seeker')} />

                                {/* Smart ID Field */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        {seekerData.nationality === 'citizen' ? 'Omang Number' : 'Passport Number'}
                                    </label>
                                    <div className="relative rounded-md shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Hash className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <input
                                            type="text"
                                            name="idNumber"
                                            value={seekerData.idNumber}
                                            onChange={(e) => handleChange(e, 'seeker')}
                                            className={`block w-full pl-10 pr-10 py-3 border rounded-lg focus:ring-lmo-blue focus:border-lmo-blue sm:text-sm ${seekerData.nationality === 'citizen' && seekerData.idNumber.length === 9
                                                    ? 'border-green-500 bg-green-50'
                                                    : 'border-gray-300'
                                                }`}
                                            placeholder={seekerData.nationality === 'citizen' ? "e.g. 012345678" : "Passport No."}
                                        />
                                        {seekerData.nationality === 'citizen' && seekerData.idNumber.length === 9 && (
                                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                                <CheckCircle className="h-5 w-5 text-green-500" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <InputGroup icon={<Mail />} type="email" name="email" label="Email Address" placeholder="you@example.com" onChange={(e) => handleChange(e, 'seeker')} />

                            <button type="submit" className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-lmo-blue hover:bg-blue-700 transition-all">
                                <span>Create Job Seeker Account</span>
                                <ArrowRight size={16} />
                            </button>
                        </form>
                    )}

                    {/* ================= EMPLOYER FORM ================= */}
                    {accountType === 'employer' && (
                        <form className="space-y-6 animate-fadeIn">
                            <div className="border-b border-gray-100 pb-2 mb-4">
                                <h3 className="text-lg font-medium text-gray-900">Contact Person</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputGroup icon={<User />} name="contactFirstName" label="First Name" placeholder="Contact Person Name" onChange={(e) => handleChange(e, 'employer')} />
                                <InputGroup icon={<User />} name="contactLastName" label="Last Name" placeholder="Contact Person Surname" onChange={(e) => handleChange(e, 'employer')} />
                            </div>

                            <div className="border-b border-gray-100 pb-2 mb-4 pt-4">
                                <h3 className="text-lg font-medium text-gray-900">Organization Details</h3>
                            </div>

                            <InputGroup icon={<Building />} name="companyName" label="Organization / Company Name" placeholder="e.g. Botswana Power Corp" onChange={(e) => handleChange(e, 'employer')} />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputGroup icon={<Hash />} name="companyRegNumber" label="Company Reg. No / UIN" placeholder="e.g. UIN-BW-000..." onChange={(e) => handleChange(e, 'employer')} />

                                {/* Industry Dropdown */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                                    <div className="relative rounded-md shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Briefcase className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <select
                                            name="industry"
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-lmo-blue focus:border-lmo-blue sm:text-sm bg-white"
                                            onChange={(e) => handleChange(e, 'employer')}
                                        >
                                            <option value="">Select Industry...</option>
                                            <option value="mining">Mining & Quarrying</option>
                                            <option value="tourism">Tourism & Hospitality</option>
                                            <option value="finance">Finance & Insurance</option>
                                            <option value="tech">Information Technology</option>
                                            <option value="agri">Agriculture</option>
                                            <option value="gov">Government / Parastatal</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <InputGroup icon={<Phone />} name="phone" label="Office Telephone" placeholder="+267 390 0000" onChange={(e) => handleChange(e, 'employer')} />
                            <InputGroup icon={<Mail />} type="email" name="email" label="Official Email Address" placeholder="hr@company.bw" onChange={(e) => handleChange(e, 'employer')} />

                            <button type="submit" className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-blue-900 hover:bg-blue-800 transition-all">
                                <span>Create Employer Account</span>
                                <Building size={16} />
                            </button>
                        </form>
                    )}

                </div>
            </div>
        </div>
    );
};

// Helper Component to keep code clean
const InputGroup = ({ label, name, type = "text", placeholder, icon, onChange }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                {React.cloneElement(icon, { className: "h-5 w-5 text-gray-400" })}
            </div>
            <input
                type={type}
                name={name}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-lmo-blue focus:border-lmo-blue sm:text-sm placeholder-gray-400"
                placeholder={placeholder}
                onChange={onChange}
            />
        </div>
    </div>
);

export default Register;