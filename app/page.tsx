"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Star } from "lucide-react";
import UserProfileButton from "@/components/UserProfileButton";
import { useSession } from "next-auth/react";
import { Carousel } from "@/components/carousel";
import { useRouter } from "next/navigation";
import LoaderNew from "@/components/LoaderNew";
import { Menu, X } from "lucide-react";
import HeroSection from "@/components/Hero";
import { SparklesPreview } from "@/components/Sparkles";
import { FloatingDockDemo } from "@/components/FloatingSideNavbar";
import { WobbleCard } from "@/components/ui/wobble-card";
import { WobbleCardDemo } from "@/components/WobbleCard";
import BrandSection from "@/components/ui/BrandSection";
// import BrandSection from "@/components/BrandSection";

export default function HomePage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Cart", path: "/cart" },
  ];
  const router = useRouter();
  const { data, status } = useSession();
  const [productList, setproductList] = useState<any>();
  const categories = ["Electronics", "Fashion", "Home", "Books", "Fitness"];
  
  useEffect(() => {
    const fetchData = async () => {
      const data = await fetch(`/api/products`);
      const { products } = await data.json();
      // console.log(products)
      setproductList(products);
    };
    fetchData();
  }, []);

  if (!productList)
    return (
      <div className="flex min-h-screen w-full justify-center items-center">
        {/* <Loader color="#171717" glow="#737272" /> */}
        <LoaderNew />
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br bg-black w-full">
      {/* Header - Full Width */}
     <div className="sticky top-0 z-50 w-full">
  {/* Glassmorphism navbar with backdrop blur */}
  <div className="bg-black/60 backdrop-blur-md border-b border-white/20 px-4 sm:px-6 py-4 shadow-lg">
    <header className="flex justify-between items-center max-w-7xl mx-auto">
      {/* Logo with glow effect */}
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* <motion.h1
          className="text-3xl font-[pacifico] font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent hover:scale-105 transition-transform cursor-pointer"
          whileHover={{ 
            filter: "drop-shadow(0 0 8px rgba(59, 130, 246, 0.5))"
          }}
        > */}
          <motion.h1
          className="text-3xl font-[pacifico] font-bold bg-gradient-to-r text-white hover:scale-105 transition-transform cursor-pointer"
          whileHover={{ 
            filter: "drop-shadow(0 0 8px rgba(59, 130, 246, 0.5))"
          }}
        >
          <Link href="/">GenCaseZ</Link>
        </motion.h1>
        {/* Subtle glow behind logo */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-20 blur-xl -z-10 rounded-full"></div>
      </motion.div>

      {/* Right side */}
      <div className="flex items-center gap-6">
        {/* Desktop Nav with modern styling */}
        <nav className="hidden md:flex space-x-1 bg-gray-50/50 rounded-full px-2 py-1 backdrop-blur-sm">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              <Button 
                variant="ghost" 
                className="relative rounded-full px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-white/70 transition-all duration-300 group"
              >
                <Link href={link.path} className="relative z-10">
                  {link.name}
                </Link>
                {/* Hover effect background */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>
            </motion.div>
          ))}
        </nav>

        {/* Mobile Menu Button with animation */}
        <motion.div 
          className="block md:hidden"
          whileTap={{ scale: 0.95 }}
        >
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleSidebar}
            className="relative rounded-full bg-gray-50/50 backdrop-blur-sm hover:bg-white/70 border border-gray-200/50 transition-all duration-300"
          >
            <motion.div
              animate={{ rotate: isSidebarOpen ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu className="h-5 w-5 text-gray-700" />
            </motion.div>
          </Button>
        </motion.div>

        {/* Auth/Profile with enhanced styling */}
        <motion.div 
          whileHover={{ scale: 1.05 }} 
          whileTap={{ scale: 0.95 }}
          className="relative"
        >
          {status === "loading" && (
            <div className="flex items-center gap-2 px-4 py-2">
              <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-gray-600 text-sm">Loading...</span>
            </div>
          )}
          
          {status === "unauthenticated" && (
            <Link
              href="/signin"
              className="relative overflow-hidden font-[poppins] font-semibold bg-gradient-to-r from-gray-900 to-black text-white px-6 py-2.5 rounded-full hover:shadow-lg transition-all duration-300 group"
            >
              <span className="relative z-10">Sign In</span>
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              {/* Shine effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700"></div>
            </Link>
          )}
          
          {status !== "loading" && status !== "unauthenticated" && (
            <div className="relative">
              <UserProfileButton />
              {/* Optional: Add notification dot */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-red-400 to-red-500 rounded-full border-2 border-white animate-pulse"></div>
            </div>
          )}
        </motion.div>
      </div>
    </header>
  </div>
  
  {/* Optional: Animated border at bottom */}
  <div className="h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>
</div>

      {/* Hero Section - Full Width */}
      <HeroSection />
      
      {/* Brand Section - NEW */}
      <BrandSection />
      
      <WobbleCardDemo />
      {/* <SparklesPreview /> */}
      <FloatingDockDemo />

      {/* Features Section - Full Width */}
      <section className="w-full px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {["Fast Shipping", "Top Rated", "24/7 Support"].map(
            (feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center space-x-3">
                  <Star className="w-6 h-6 text-yellow-500" />
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
                    {feature}
                  </h3>
                </div>
                <p className="mt-2 text-gray-600 text-sm sm:text-base">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae,
                  itaque.
                </p>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* Carousel - Full Width */}
      <section className="py-12 w-full">
        <Carousel products={productList} />
      </section>

      {/* Shop by Category - Full Width */}
      <section className="py-12 w-full px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {[
            ...new Map(
              productList.map((p: any) => [p.category.toLowerCase(), p])
            ).values(),
          ].map((product: any, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl shadow-md p-4 text-center hover:shadow-xl transition cursor-pointer"
            >
              <Link
                href={`/products?category=${encodeURIComponent(
                  product.category
                )}`}
              >
                <Image
                  src={product.images[0]}
                  alt={product.category}
                  width={100}
                  height={100}
                  className="mx-auto mb-2 rounded-full object-cover h-24 w-24"
                />
                <p className="text-gray-700 font-semibold capitalize">
                  {product.category}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Best Sellers - Full Width */}
      <section className="py-12 w-full px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Best Sellers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {productList.slice(0, 4).map((product : any, i: any) => (
            <motion.div
              key={product._id}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >
              <Image
                src={product.images[0]}
                alt={product.productname}
                width={400}
                height={400}
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mt-1">${product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials - Full Width with Background */}
      <section className="bg-gray-50 py-12 w-full px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              customer: "John Doe",
              review:
                "Fantastic experience! Great product and super fast delivery.",
            },
            {
              customer: "Alex",
              review: "Great Products and good use experience",
            },
            {
              customer: "Huxn",
              review: "Recommended!",
            },
          ].map((data, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-xl shadow hover:shadow-md transition"
            >
              <p className="text-gray-600 italic">{data.review}</p>
              <div className="mt-4 flex items-center space-x-3">
                <span className="font-semibold text-gray-800">
                  {data.customer}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
