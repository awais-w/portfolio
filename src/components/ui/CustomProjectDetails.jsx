import React from 'react';

const details = {
  natwest_ui: {
    logo: '/images/logos/natwest.png',
    title: 'NatWest Premier App',
    description:
      'A mobile application for NatWest Premier account holders offering curated lifestyle benefits and seamless bookings—from cinema e-codes to holiday and event tickets.',
    primaryImage: '/images/details-images/primary/natwest_ui.png',
    gradient: 'bg-gradient-to-tr from-[#2c3399] via-[#7c5c99] to-[#e6a68c]',
    tools: [
      { name: 'Sketch', icon: '/images/tools/sketch.png' },
      { name: 'Illustrator', icon: '/images/tools/illustrator.png' },
      { name: 'Photoshop', icon: '/images/tools/photoshop.png' },
      { name: 'Zeplin', icon: '/images/tools/zeplin.png' }
    ],
    activities: [
      'Visual research, ideation, and high-craft UI exploration for a premier banking audience.',
      'Partnered with UX, marketing, engineering, and product management to align experience and feasibility.',
      'Translated NatWest brand language into accessible, mobile-first interaction patterns.',
      'Defined component behaviours and collaborated closely with marketing on content integration.'
    ],
    screens: [
      'image3.png',
      'image1.png',
      'image2.png',
      'image4.png',
      'image5.png',
      'image6.png',
      'image7.png',
      'image8.png'
    ].map((img) => `/images/slider/natwest_ui/${img}`)
  },
  accolade_ui: {
    logo: '/images/logos/mastercard.png',
    title: 'Accolade Bank Benefits Hub',
    description:
      'A white-label web product built for the Mastercard Benefits Optimizer (MBO) program—enabling partner banks to deploy branded loyalty hubs on a single themeable platform.',
    primaryImage: '/images/details-images/primary/accolade.png',
    gradient: 'bg-gradient-to-br from-[#166e75] via-[#1a5c87] to-[#7fb3bd]',
    tools: [
      { name: 'Illustrator', icon: '/images/tools/illustrator.png' },
      { name: 'Photoshop', icon: '/images/tools/photoshop.png' }
    ],
    activities: [
      'Created a modular white-label design language and reusable style guide.',
      'Structured visual foundations so partner bank themes could be swapped cleanly.',
      'Translated wireframe prototypes into responsive desktop and mobile interfaces.',
      'Established visual standards adopted by designers across client rollouts.'
    ],
    screens: [
      'desktop1.jpg',
      'desktop2.jpg',
      'desktop3.jpg',
      'mobile1.jpg',
      'mobile2.jpg',
      'mobile3.jpg'
    ].map((img) => `/images/slider/accolade_dev/${img}`)
  }
};

const CustomProjectDetails = ({ project }) => {
  const data = details[project.id];
  if (!data) return null;

  return (
    <div className="w-full">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 text-center">
        <div className="inline-flex px-4 py-2 rounded-xl bg-white border border-black/10 shadow-xs mb-5">
          <img
            src={data.logo}
            alt={data.title}
            className="h-8 object-contain"
          />
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold text-ink tracking-tight mb-4">
          {data.title}
        </h2>
        <p className="text-base text-ink-secondary leading-relaxed max-w-2xl mx-auto">
          {data.description}
        </p>

        {project.industry && (
          <div className="flex flex-wrap justify-center gap-2 mt-5">
            {project.industry.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-pill border border-hairline text-ink-secondary text-xs font-mono rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className={`w-full py-10 ${data.gradient}`}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <img
            src={data.primaryImage}
            alt={data.title}
            className="max-w-full md:max-w-3xl mx-auto rounded-xl shadow-2xl"
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10 sm:space-y-12">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-4">
              Tools Used
            </h3>
            <ul className="space-y-3">
              {data.tools.map((tool) => (
                <li key={tool.name} className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-white border border-black/10 p-1 flex items-center justify-center shadow-xs">
                    <img
                      src={tool.icon}
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <span className="text-sm font-medium text-ink">
                    {tool.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-8">
            <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-4">
              Key Contributions
            </h3>
            <ul className="space-y-2.5">
              {data.activities.map((activity) => (
                <li
                  key={activity}
                  className="flex items-start gap-3 text-sm text-ink-secondary leading-relaxed"
                >
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-cyan shrink-0"
                    aria-hidden="true"
                  />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan">
              Interface Screens
            </h3>
            <span className="text-xs text-ink-muted">Scroll horizontally</span>
          </div>

          <div className="flex overflow-x-auto gap-5 pb-4 snap-x">
            {data.screens.map((screen, index) => (
              <div
                key={screen}
                className="flex-none w-[82vw] sm:w-[320px] md:w-[360px] snap-center"
              >
                <a
                  href={screen}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <img
                    src={screen}
                    alt={`${data.title} screen ${index + 1}`}
                    loading="lazy"
                    className="w-full rounded-xl border border-hairline shadow-md group-hover:border-accent-cyan/40 transition-colors"
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomProjectDetails;
