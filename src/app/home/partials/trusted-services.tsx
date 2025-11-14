import Image from 'next/image';
import React from 'react';

import { Marquee } from '@/components/ui/marquee';

import { trustedServicesData, trustedServicesSeparator } from '@/constants/trusted-services-data';

const TrustedServices = () => {
  return (
    <section className="bg-primary-300 py-4 mt-12 md:py-6">
      <ServicesMarquee />
    </section>
  );
};

export default TrustedServices;

const ServicesMarquee = () => {
  const items = trustedServicesData.flatMap((text, index) => [
    <span key={`text-${index}`}>{text}</span>,
    <Image
      key={`sep-${index}`}
      src={trustedServicesSeparator}
      alt="separator"
      className="mx-2 h-10 w-10 opacity-80"
    />,
  ]);

  return (
    <div className="custom-container overflow-hidden">
      <Marquee className="gap-12 text-white text-2xl md:text-4xl font-bold tracking-tight">
        {items}
      </Marquee>
    </div>
  );
};
