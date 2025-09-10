import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, Mail } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-emerald-600 to-green-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Ready to Begin Your
          <span className="block text-emerald-200">Yoga Journey in Kerala?</span>
        </h2>
        
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90 leading-relaxed">
          Join thousands of students who have transformed their lives through our authentic Yoga Teacher Training Courses set in the serene beauty of Kerala.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
          <Button 
            size="lg" 
            className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 text-lg rounded-full transition-all duration-300 transform hover:scale-105"
          >
            Book Your Program
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div className="flex items-center justify-center space-x-3">
            <Phone className="h-6 w-6 text-emerald-200" />
            <div>
              <p className="text-sm opacity-80">Call us directly</p>
              <p className="text-lg font-semibold">+91 9876543210</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center space-x-3">
            <Mail className="h-6 w-6 text-emerald-200" />
            <div>
              <p className="text-sm opacity-80">Email us</p>
              <p className="text-lg font-semibold">info@rishikulyogshalakerala.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
