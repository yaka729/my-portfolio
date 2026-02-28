export type Project = {
  id: string
  title: string
  description: string
  techStack: string[]
  imageUrl: string
  link?: string
}

export const projects: Project[] = [
  {
    id: 'portfolio',
    title: 'Personal Portfolio Site',
    description:
      '基于 React、TypeScript、Vite 与 Tailwind CSS 构建的个人作品集网站，注重动画细节与信息层级展示。',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    imageUrl:
      'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200',
    link: '#',
  },
  {
    id: 'dashboard',
    title: 'Analytics Dashboard',
    description:
      '一个用于展示业务指标的实时可视化看板，包含图表、筛选器、权限控制与响应式布局。',
    techStack: ['React', 'Recharts', 'Zustand', 'Tailwind CSS'],
    imageUrl:
      'https://images.pexels.com/photos/6476584/pexels-photo-6476584.jpeg?auto=compress&cs=tinysrgb&w=1200',
    link: '#',
  },
  {
    id: 'design-system',
    title: 'UI Design System',
    description:
      '抽象出常用组件与设计 token，沉淀一套可复用的前端组件库与样式体系，提高开发一致性。',
    techStack: ['Storybook', 'React', 'TypeScript', 'Tailwind CSS'],
    imageUrl:
      'https://images.pexels.com/photos/2706379/pexels-photo-2706379.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
]

