"use client";

import { useState, useEffect, useCallback } from "react";
import { parsePhoneNumber } from "libphonenumber-js";

interface LocationData {
  valid: boolean;
  country: string | undefined;
  countryCallingCode: string;
  nationalNumber: string;
  type: string | undefined;
  formatted: {
    international: string;
    national: string;
    uri: string;
  };
}

export default function Home() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [result, setResult] = useState<LocationData | null>(null);
  const [error, setError] = useState("");
  const [shareLink, setShareLink] = useState("");
  const [copied, setCopied] = useState(false);

  const checkPhoneNumber = useCallback((number: string) => {
    setError("");
    setResult(null);
    setShareLink("");
    setCopied(false);

    if (!number.trim()) {
      setError("Please enter a phone number");
      return;
    }

    try {
      const parsed = parsePhoneNumber(number);
      
      if (!parsed) {
        setError("Invalid phone number format");
        return;
      }

      const locationData = {
        valid: parsed.isValid(),
        country: parsed.country,
        countryCallingCode: parsed.countryCallingCode,
        nationalNumber: parsed.nationalNumber,
        type: parsed.getType(),
        formatted: {
          international: parsed.formatInternational(),
          national: parsed.formatNational(),
          uri: parsed.getURI(),
        },
      };

      setResult(locationData);

      // Generate shareable link
      const baseUrl = typeof window !== "undefined" ? window.location.origin + window.location.pathname : "";
      const link = `${baseUrl}?phone=${encodeURIComponent(number)}`;
      setShareLink(link);
    } catch {
      setError("Unable to parse phone number. Please include country code (e.g., +1 for US)");
    }
  }, []);

  useEffect(() => {
    // Check if there's a phone number in the URL on mount
    const params = new URLSearchParams(window.location.search);
    const phone = params.get("phone");
    if (phone) {
      setPhoneNumber(phone);
      // Use setTimeout to avoid synchronous setState in effect
      setTimeout(() => checkPhoneNumber(phone), 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    checkPhoneNumber(phoneNumber);
  };

  const copyToClipboard = async () => {
    if (shareLink) {
      try {
        await navigator.clipboard.writeText(shareLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Clipboard API not available or permission denied
      }
    }
  };

  const getCountryName = (code: string) => {
    const countries: { [key: string]: string } = {
      US: "United States",
      GB: "United Kingdom",
      CA: "Canada",
      AU: "Australia",
      DE: "Germany",
      FR: "France",
      IT: "Italy",
      ES: "Spain",
      JP: "Japan",
      CN: "China",
      IN: "India",
      BR: "Brazil",
      MX: "Mexico",
      RU: "Russia",
      ZA: "South Africa",
      KR: "South Korea",
      NL: "Netherlands",
      SE: "Sweden",
      NO: "Norway",
      DK: "Denmark",
      FI: "Finland",
      PL: "Poland",
      TR: "Turkey",
      SA: "Saudi Arabia",
      AE: "United Arab Emirates",
      SG: "Singapore",
      MY: "Malaysia",
      TH: "Thailand",
      ID: "Indonesia",
      PH: "Philippines",
      VN: "Vietnam",
      NZ: "New Zealand",
      AR: "Argentina",
      CL: "Chile",
      CO: "Colombia",
      PE: "Peru",
      VE: "Venezuela",
      EG: "Egypt",
      NG: "Nigeria",
      KE: "Kenya",
      GH: "Ghana",
      PT: "Portugal",
      GR: "Greece",
      CZ: "Czech Republic",
      HU: "Hungary",
      RO: "Romania",
      AT: "Austria",
      CH: "Switzerland",
      BE: "Belgium",
      IE: "Ireland",
      IL: "Israel",
      PK: "Pakistan",
      BD: "Bangladesh",
      LK: "Sri Lanka",
      NP: "Nepal",
    };
    return countries[code] || code;
  };

  const getTypeLabel = (type: string | undefined) => {
    if (!type) return "Unknown";
    const types: { [key: string]: string } = {
      MOBILE: "Mobile",
      FIXED_LINE: "Landline",
      FIXED_LINE_OR_MOBILE: "Mobile/Landline",
      TOLL_FREE: "Toll Free",
      PREMIUM_RATE: "Premium Rate",
      SHARED_COST: "Shared Cost",
      VOIP: "VoIP",
      PERSONAL_NUMBER: "Personal Number",
      PAGER: "Pager",
      UAN: "Universal Access Number",
      VOICEMAIL: "Voicemail",
    };
    return types[type] || type;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Phone Number Location Checker
          </h1>
          <p className="text-lg text-gray-600">
            Check phone number location and generate shareable links
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <form onSubmit={handleSubmit} className="mb-6">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Enter Phone Number (with country code)
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                id="phone"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+1 (555) 123-4567"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
              >
                Check
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Example: +1 555 123 4567, +44 20 7946 0958, +91 98765 43210
            </p>
          </form>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {result && (
            <div className="space-y-6">
              {/* Status Badge */}
              <div className="flex items-center gap-2">
                <span
                  className={`px-4 py-2 rounded-full text-sm font-medium ${
                    result.valid
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {result.valid ? "✓ Valid Number" : "✗ Invalid Number"}
                </span>
              </div>

              {/* Location Info */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Country</h3>
                  <p className="text-2xl font-bold text-gray-900">
                    {result.country ? `${getCountryName(result.country)} (${result.country})` : 'Unknown'}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Country Code</h3>
                  <p className="text-2xl font-bold text-gray-900">+{result.countryCallingCode}</p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Number Type</h3>
                  <p className="text-2xl font-bold text-gray-900">{getTypeLabel(result.type)}</p>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">National Number</h3>
                  <p className="text-2xl font-bold text-gray-900">{result.nationalNumber}</p>
                </div>
              </div>

              {/* Formatted Numbers */}
              <div className="bg-gray-50 p-6 rounded-xl space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Formatted Numbers</h3>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm text-gray-600">International:</span>
                    <p className="text-lg font-mono text-gray-900">{result.formatted.international}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">National:</span>
                    <p className="text-lg font-mono text-gray-900">{result.formatted.national}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">URI:</span>
                    <p className="text-lg font-mono text-gray-900">{result.formatted.uri}</p>
                  </div>
                </div>
              </div>

              {/* Share Link */}
              {shareLink && (
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-xl text-white">
                  <h3 className="text-lg font-semibold mb-3">Share This Result</h3>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={shareLink}
                      readOnly
                      className="flex-1 px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 font-mono text-sm"
                    />
                    <button
                      onClick={copyToClipboard}
                      className="px-6 py-2 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-colors shadow-md"
                    >
                      {copied ? "Copied!" : "Copy Link"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">How It Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Enter any phone number with its country code to instantly check its location, carrier type, 
            and get formatted versions. Generate a shareable link to send the results to anyone!
          </p>
        </div>
      </div>
    </div>
  );
}
