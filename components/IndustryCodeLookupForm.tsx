import React, { useState, useMemo } from 'react';
import { industryCodes } from '../logic/industryCodeData';

const IndustryCodeLookupForm: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCodes = useMemo(() => {
    if (!searchTerm.trim()) {
      return industryCodes.slice(0, 20); // Show first 20 by default
    }
    const lowercasedTerm = searchTerm.toLowerCase();
    return industryCodes.filter(
      code =>
        code.code.includes(lowercasedTerm) ||
        code.description.toLowerCase().includes(lowercasedTerm)
    );
  }, [searchTerm]);

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="search-code" className="block text-sm font-medium text-gray-700 mb-1">
          업종코드 또는 업종명 검색
        </label>
        <input
          type="text"
          id="search-code"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
          placeholder="예: 소프트웨어, 유튜버"
        />
      </div>
      <div className="max-h-80 overflow-y-auto border rounded-md p-2 bg-gray-50">
        {filteredCodes.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {filteredCodes.map(code => (
              <li key={code.code} className="py-2 px-1">
                <p className="font-bold text-blue-600">{code.code}</p>
                <p className="text-sm text-gray-700">{code.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500 py-4">검색 결과가 없습니다.</p>
        )}
      </div>
    </div>
  );
};

export default IndustryCodeLookupForm;
