'use client';

export default function Services() {
  const services = [
    {
      title: 'Metal Fabrication',
      description: 'Precision cutting, bending, and welding services for all types of metal components with state-of-the-art equipment.',
      features: ['CNC Machining', 'Laser Cutting', 'Welding & Assembly']
    },
    {
      title: 'Custom Manufacturing',
      description: 'Tailored manufacturing solutions designed to meet your specific requirements and industry standards.',
      features: ['Prototyping', 'Production Runs', 'Quality Control']
    },
    {
      title: 'Industrial Automation',
      description: 'Advanced automation systems to streamline your production processes and increase efficiency.',
      features: ['System Design', 'Integration', 'Maintenance']
    },
    {
      title: 'Engineering Consulting',
      description: 'Expert guidance on design optimization, material selection, and manufacturing processes.',
      features: ['Design Review', 'Cost Analysis', 'Process Optimization']
    },
    {
      title: 'Sheet Metal Work',
      description: 'Comprehensive sheet metal services including forming, stamping, and finishing operations.',
      features: ['Forming', 'Stamping', 'Powder Coating']
    },
    {
      title: 'Structural Steel',
      description: 'Heavy-duty structural steel fabrication for construction and industrial applications.',
      features: ['Beam Fabrication', 'Column Assembly', 'On-site Installation']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive fabrication and technology solutions tailored to your industry needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
