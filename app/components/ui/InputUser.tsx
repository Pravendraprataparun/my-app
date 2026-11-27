
"use client";

import React from "react";

interface InputUserProps {
  name: string;
  label: string;
  type?: string;
  value: string;
  required?: boolean;
  placeholder?: string;
  error?: string;
  rightElement?: React.ReactNode;
  inputRightElement?: React.ReactNode;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function InputUser({
  name,
  label,
  type = "text",
  value,
  required = false,
  placeholder,
  error,
  onChange,
  rightElement,
  inputRightElement,
}: InputUserProps) {
  return (
    <div className="relative w-full">

      <div className="flex items-center justify-between mb-2">

        <label
          htmlFor={name}
          className="block text-sm font-semibold text-gray-900"
        >
          {label}
          {required && (
            <span className="text-[#078f86] ml-1">*</span>
          )}
        </label>

        {rightElement}

      </div>

      <div className="relative w-full">

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          required={required}
          placeholder={placeholder}
          onChange={onChange}
          className="w-full rounded-lg border border-gray-300 p-3 pr-12 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/10"
        />

        {inputRightElement && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-4">
            {inputRightElement}
          </div>
        )}

      </div>

      {error && (
        <p className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}
