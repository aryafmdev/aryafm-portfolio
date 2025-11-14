import { Icon } from '@iconify/react';

type Service = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export const serviceData: Service[] = [
  {
    icon: <Icon icon='lucide:code-xml' />,
    title: 'Frontend Development',
    description:
      'I build responsive, accessible, and scalable websites using modern frontend tools and best practices.',
  },
  {
    icon: <Icon icon='mynaui:globe' />,
    title: 'Web Performance Optimization',
    description:
      'I optimize websites for speed, and efficiency to ensure smooth experiences accross all devices.',
  },
  {
    icon: <Icon icon='ph:diamonds-four' />,
    title: 'Component Based UI',
    description:
      'I spesialize in crafting reuseable UI components that are clean, maintainable, and aligned with design system.',
  },
  {
    icon: <Icon icon='bi:phone' />,
    title: 'Responsive Design',
    description:
      'I ensure that every layout adapts beautifully to different screen sizes - from mobile to desktop.',
  },
];
