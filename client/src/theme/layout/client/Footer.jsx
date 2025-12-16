import { MdMail } from 'react-icons/md'

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-400 py-10 px-6 md:px-12">
          <div className="container mx-auto text-center">
            <p className="mb-4">&copy; {new Date().getFullYear()} Community Issue Tracker. All rights reserved.</p>
            <div className="flex justify-center space-x-4">
              <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
              <span className="text-gray-600">|</span>
              <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
              <span className="text-gray-600">|</span>
              <a href="mailto:contact@communityissuetraker.com" className="hover:text-white transition-colors duration-200 flex items-center">
                <MdMail className="w-4 h-4 mr-1" />
                Contact Us
              </a>
            </div>
          </div>
        </footer>
    )
}

export default Footer