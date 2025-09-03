"use client";

import type React from "react";

import { CheckCircle } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const features = [
    {
      title: "Social Community Platform",
      description: "Beincom is the platform for building and engaging with communities.",
    },
    {
      title: "Always Reach",
      description: "Contents created by communities are always distributed to all members' newsfeeds.",
    },
    {
      title: "Quality Content",
      description: "Read & Write with quality and earn rewards for each post.",
    },
    {
      title: "Security",
      description: "Rigorous account verification and security mechanisms using Web3 (Blockchain) technology.",
    },
  ];

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-primary via-primary to-primary p-12 text-white relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-purple-800/50 to-transparent"></div>

        <div className="flex flex-col justify-center max-w-lg relative z-10">
          <div className="mb-16">
            <h1 className="text-4xl font-bold text-white">beincom</h1>
          </div>

          <div className="space-y-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-white mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-balance">{feature.title}</h3>
                  <p className="text-purple-100 leading-relaxed text-pretty">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-white">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
