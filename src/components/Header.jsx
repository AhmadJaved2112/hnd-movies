import { Link } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import { BiSearch } from 'react-icons/bi'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isSearchOpen, setIsSearchOpen] = useState(false)

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
    const toggleSearch = () => setIsSearchOpen(!isSearchOpen)

    const menuVariants = {
        closed: {
            x: "100%",
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 30
            }
        },
        open: {
            x: 0,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 30
            }
        }
    }

    const linkVariants = {
        hover: {
            scale: 1.05,
            color: "#9A5EDC",
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 10
            }
        },
        tap: {
            scale: 0.95
        }
    }

    return (
        <nav className='container mx-auto px-4 md:px-6 lg:px-0 text-white relative'>
            <div className='flex justify-between items-center py-4 md:py-5'>

                <motion.div
                    className='text-3xl md:text-4xl lg:text-5xl font-bold cursor-pointer'
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    HnD<span className='text-blue-500'>Movies</span>
                </motion.div>


                <div className='hidden lg:flex lg:items-center lg:gap-8'>
                    <div className='flex gap-6 xl:gap-8'>
                        {['Home', 'Trending', 'Popular', 'Top Rated', 'Now Playing'].map((item) => (
                            <motion.div
                                key={item}
                                variants={linkVariants}
                                whileHover="hover"
                                whileTap="tap"
                            >
                                <Link
                                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                                    className='text-white hover:text-[#9A5EDC] transition-colors duration-300 font-medium'
                                >
                                    {item}
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>


                <div className='flex items-center gap-4 lg:hidden'>
                    <motion.button
                        onClick={toggleMenu}
                        whileTap={{ scale: 0.9 }}
                        className='text-3xl text-white p-2 focus:outline-none z-50'
                    >
                        {isMenuOpen ? <HiX /> : <HiMenu />}
                    </motion.button>
                </div>
            </div>


            <AnimatePresence>
                {isSearchOpen && (
                    <motion.div
                        className='lg:hidden mt-3 px-2'
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                    >
                        <div className='relative'>
                            <input
                                type="search"
                                placeholder='Search movies...'
                                className='w-full bg-gray-500/50 backdrop-blur-sm rounded-full px-5 py-3 outline-none ring-none border-none text-sm transition-all placeholder:text-gray-400'
                                autoFocus
                            />
                            <BiSearch className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg' />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            className='fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden'
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={toggleMenu}
                        />

                        {/* Menu Panel */}
                        <motion.div
                            className='fixed top-0 right-0 h-full w-3/4 max-w-sm bg-linear-to-b from-gray-900 to-black 
                                     shadow-2xl z-50 lg:hidden border-l border-gray-800'
                            variants={menuVariants}
                            initial="closed"
                            animate="open"
                            exit="closed"
                        >
                            <div className='flex flex-col h-full'>
                                {/* Menu Header */}
                                <div className='flex justify-between items-center p-6 border-b border-gray-800'>
                                    <motion.div
                                        className='text-2xl lg:text-5xl font-bold cursor-pointer'
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        HnD<span className='text-[#9A5EDC]'>Movies</span>
                                    </motion.div>
                                    <motion.button
                                        onClick={toggleMenu}
                                        whileTap={{ scale: 0.9 }}
                                        className='text-2xl text-white p-2 hover:text-[#9A5EDC] transition-colors'
                                    >
                                        <HiX />
                                    </motion.button>
                                </div>

                                {/* Menu Links */}
                                <div className='flex flex-col p-6 space-y-6'>
                                    {['Home', 'Trending', 'Popular', 'Top Rated', 'Now Playing'].map((item, index) => (
                                        <motion.div
                                            key={item}
                                            initial={{ x: 50, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: index * 0.1 }}
                                            whileHover={{ x: 10 }}
                                        >
                                            <Link
                                                to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                                                className='text-gray-300 hover:text-[#9A5EDC] text-lg font-medium 
                                                         transition-colors duration-300 flex items-center gap-3'
                                                onClick={toggleMenu}
                                            >
                                                {item}
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </nav>
    )
}

export default Header