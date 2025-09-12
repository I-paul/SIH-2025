// Custom Link component for navigation
import { motion } from "framer-motion";

const variantClasses = {
  Navbar: "text-white hover:text-blue-300",
  Headings: "text-blue-600 hover:text-blue-800",
  Footer: "text-gray-500 hover:text-gray-700",
  Default: "text-black hover:text-gray-800",
};

const Link = ({ href, children, className = "", variant = "Headings", ...props }) => {
  return (
    <motion.a
      href={href}
      className={`p-2 cursor-pointer transition-colors duration-200 ${variantClasses[variant]} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
      target="blank"
    >
      {children}
    </motion.a>
  );
};

export default Link;