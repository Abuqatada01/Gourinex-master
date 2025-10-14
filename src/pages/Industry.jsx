import React from "react";
import {
  User,
  FlaskConical,
  Package,
  Award,
  FileText,
  Factory,
  Mail,
  Phone,
  Database,
} from "lucide-react";

export default function Industry() {
  return (
    <section className="primary-bg text-gray-800">
      {/* Banner */}
      <div className="bg-gradient-to-r from-green-600 to-green-600 text-white py-20 text-center rounded-b-3xl shadow-xl">
<<<<<<< HEAD
        <h1 className="text-5xl primary-font uppercase font-bold mb-4">
          Pharmaceutical Industry
        </h1>
        <p className="text-lg secondary-font max-w-xl mx-auto">
=======
        <h1 className="text-5xl font-bold mb-4">Pharmaceutical Industry</h1>
        <p className="text-lg max-w-xl mx-auto">
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
          Empowering innovation in healthcare with our reliable specialty
          chemicals.
        </p>
      </div>

      {/* Introduction */}
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
<<<<<<< HEAD
        <p className="text-gray-600 text-lg secondary-font leading-relaxed">
=======
        <p className="text-gray-600 text-lg leading-relaxed">
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
          Gourinex offers high-purity chemicals that meet pharmaceutical-grade
          standards, used globally for drug formulation and stabilization. Our
          industry-focused solutions prioritize safety, quality, and efficiency,
          supporting modern medical advancements.
        </p>
      </div>

      {/* Info Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-4 pb-20">
        {/* Left: Product Info */}
        <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl shadow-md border border-green-100 space-y-6">
<<<<<<< HEAD
          <h3 className="text-xl secondary-fontfont-semibold text-green-700 flex items-center gap-2">
=======
          <h3 className="text-xl font-semibold text-green-700 flex items-center gap-2">
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
            <Package className="w-5 h-5" /> Product Info
          </h3>
          <InfoItem icon={User} label="Name" value="PharmaShield 27" />
          <InfoItem icon={FlaskConical} label="Formula" value="C17H21NO4" />
          <InfoItem
            icon={Package}
            label="Product Details"
            value="API Stabilizer, Water-soluble, 98% purity"
          />
          <InfoItem
            icon={Award}
            label="Benefits"
            value="High stability, Low toxicity, Easy formulation"
          />
          <InfoItem icon={FileText} label="TDS" value="Download available" />
        </div>

        {/* Right: Client Info */}
        <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl shadow-md border border-green-100 space-y-6">
<<<<<<< HEAD
          <h3 className="text-xl secondary-fontfont-semibold text-green-700 flex items-center gap-2">
=======
          <h3 className="text-xl font-semibold text-green-700 flex items-center gap-2">
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
            <Factory className="w-5 h-5" /> Client Info
          </h3>
          <InfoItem icon={User} label="Name" value="Mr. Arjun Patel" />
          <InfoItem icon={Factory} label="Companies" value="PharmaWell Inc." />
          <InfoItem icon={Mail} label="Email" value="arjun@pharmawell.com" />
          <InfoItem icon={Phone} label="Number" value="+91 98765 43210" />
        </div>
      </div>

      {/* CTA Box */}
      <div className="max-w-4xl mx-auto px-4 pb-20">
        <div className="bg-gradient-to-r from-green-100 to-green-100 p-10 text-center rounded-xl shadow-inner border border-gray-200">
<<<<<<< HEAD
          <h4 className="text-2xl secondary-font font-semibold text-gray-700 mb-2">
=======
          <h4 className="text-2xl font-semibold text-gray-700 mb-2">
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
            Client Data
          </h4>
          <p className="text-gray-600">
            Reach out to us for tailored chemical solutions for your pharma
            needs.
          </p>
        </div>
      </div>
    </section>
  );
}

// Reusable info item
const InfoItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-4">
    <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-100">
      <Icon className="w-5 h-5 text-gray-600" />
    </div>
    <div>
<<<<<<< HEAD
      <div className="text-sm secondary-font font-semibold text-gray-700">
        {label}
      </div>
      <div className="text-sm secondary-font text-gray-500">{value}</div>
=======
      <div className="text-sm font-semibold text-gray-700">{label}</div>
      <div className="text-sm text-gray-500">{value}</div>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
    </div>
  </div>
);
