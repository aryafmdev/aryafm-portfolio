import Image from 'next/image';
import React from 'react';

import { Section } from '@/components/layouts/section';

import { serviceData } from '@/constants/services-data';


const Services = () => {
  return (
    <Section
      title=""
      subtitle=""
    >
      <div className="flex flex-col items-center gap-10 md:grid md:grid-cols-2 md:items-stretch md:gap-16">
        {/* 🔹 Kiri: Foto Developer */}
        <div className="w-full h-full mx-auto md:mx-0">
          <Image
            src="/images/developer.png"
            alt="AryaFM working"
            width={500}
            height={500}
            className="rounded-xl shadow-lg object-cover w-full h-full"
          />
        </div>

        {/* 🔹 Kanan: Skill Cards */}
        <ServiceCards>
          {serviceData.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </ServiceCards>
      </div>
    </Section>
  );
};

export default Services;

type ServiceCardsProps = {
  children: React.ReactNode;
};

const ServiceCards: React.FC<ServiceCardsProps> = ({ children }) => {
  return (
    <div className="grid grid-cols-1 h-full gap-6 md:grid-cols-2">
      {children}
    </div>
  );
};

type ServiceCard = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const ServiceCard: React.FC<ServiceCard> = ({ icon, title, description }) => {
  return (
    <div className="bg-base-background border-b border-neutral-900 p-6 shadow-sm hover:shadow-md transition">
      <div className="flex-center text-primary-300 relative size-14 rounded-full p-3 [&>*]:h-auto [&>*]:w-full">
        {icon}
        <div className="absolute inset-0 rounded-full shadow-[0_0_17px_rgba(0,147,221,0.6)] blur-3xl" />
      </div>
      <h3 className="text-md-semibold md:text-xl-semibold text-neutral-25 mt-6 text-left">
        {title}
      </h3>
      <p className="text-sm-regular md:text-md-regular mt-2 text-left text-neutral-400">
        {description}
      </p>
    </div>
  );
};

