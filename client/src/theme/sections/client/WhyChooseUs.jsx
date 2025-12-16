import { FaClipboardCheck } from "react-icons/fa";

const WhyChooseUs = () => {

    const features = [
        { icon: <FaClipboardCheck className="text-indigo-600 w-12 h-12" />, title: 'Enhanced Transparency', description: 'Track the status of your reported issues in real-time, from submission to resolution.' },
        { icon: <FaClipboardCheck className="text-indigo-600 w-12 h-12" />, title: 'Community Empowerment', description: 'Empower citizens to actively participate in improving their local communities.' },
        { icon: <FaClipboardCheck className="text-indigo-600 w-12 h-12" />, title: 'Efficient Resolution', description: 'Our streamlined process ensures that your complaints reach the right department quickly.' }
    ]

    return (
        <section className="py-20 px-6 md:px-12 bg-white">
            <div className="container mx-auto text-center">
                <h3 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">Why Choose Us?</h3>
                <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">We are dedicated to making a positive impact on your community. Our platform is designed with your needs in mind.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {
                        features.map((feature, index) => (
                            <div
                                key={index}
                                className="bg-gray-100 p-8 rounded-xl shadow-lg transform hover:scale-105 transition duration-300"
                            >
                                <div className="flex justify-center mb-4">{feature.icon}</div>
                                <h4 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h4>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        ))
                    }
                </div>
            </div>
        </section>
    )
}

export default WhyChooseUs