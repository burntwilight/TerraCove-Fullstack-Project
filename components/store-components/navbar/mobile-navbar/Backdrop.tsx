import { motion } from 'framer-motion'

const Backdrop = ({ onClick }: { onClick: () => void }) => (
    <motion.div
      className="z-10 fixed top-0 left-0 h-screen w-screen bg-black bg-opacity-50 backdrop-blur-sm"
      onClick={onClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    />
)
export default Backdrop