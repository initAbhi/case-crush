"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

const BrandSection = () => {
  const brands = [
    {
      name: "APPLE",
      models: [
        {
          name: "iPhone 17 Pro Max",
          image: "/iphone1.webp",
          link: "/products?brand=apple&model=iphone-17-pro-max"
        },
        {
          name: "iPhone 17 Pro",
          image: "/iphone2.webp",
          link: "/products?brand=apple&model=iphone-17-pro"
        },
        {
          name: "iPhone 17 Air",
          image: "/iphone3.webp",
          link: "/products?brand=apple&model=iphone-17-air"
        },
        {
          name: "iPhone 17",
          image: "/iphone4.webp",
          link: "/products?brand=apple&model=iphone-17"
        }
      ]
    },
    {
      name: "SAMSUNG",
      models: [
        {
          name: "Galaxy Z Flip7",
          image: "/samsung1.webp",
          link: "/products?brand=samsung&model=galaxy-z-flip7"
        },
        {
          name: "Galaxy S25",
          image: "/samsung2.webp",
          link: "/products?brand=samsung&model=galaxy-s25"
        },
        {
          name: "Galaxy S25 Ultra",
          image: "/samsung3.webp",
          link: "/products?brand=samsung&model=galaxy-s25-ultra"
        },
        {
          name: "Galaxy A56",
          image: "/samsung4.webp",
          link: "/products?brand=samsung&model=galaxy-a56"
        }
      ]
    },
     {
      name: "OnePlus",
      models: [
        {
          name: "Galaxy Z Flip7",
          image: "/oneplus1.webp",
          link: "/products?brand=samsung&model=galaxy-z-flip7"
        },
        {
          name: "Galaxy S25",
          image: "/oneplus2.webp",
          link: "/products?brand=samsung&model=galaxy-s25"
        },
        {
          name: "Galaxy S25 Ultra",
          image: "/oneplus3.webp",
          link: "/products?brand=samsung&model=galaxy-s25-ultra"
        },
        {
          name: "Galaxy A56",
          image: "/oneplus4.webp",
          link: "/products?brand=samsung&model=galaxy-a56"
        }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const brandVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="w-full py-20 px-0 sm:px-6 lg:px-8 bg-white">
      <div className=" mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Shop by Brand
          </h2>
          <p className="text-gray-500 text-lg font-medium">
            Discover premium phone cases for your favorite devices from top brands
          </p>
        </motion.div>

        {/* Brands Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-20"
        >
          {brands.map((brand, brandIndex) => (
            <motion.div
              key={brand.name}
              variants={brandVariants}
              className="relative"
            >
              {/* Brand Title */}
              <div className="text-center mb-12">
                <motion.h3
                  className="text-2xl md:text-3xl font-bold text-gray-900 tracking-wider mb-3 cursor-default"
                >
                  {brand.name}
                </motion.h3>
                <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
              </div>

              {/* Models Grid */}
              <motion.div
                variants={containerVariants}
                className="flex justify-center items-center gap-2"
              >
                {brand.models.map((model, modelIndex) => (
                  <motion.div
                    key={model.name}
                    variants={itemVariants}
                    whileHover={{ 
                      y: -8,
                      transition: { duration: 0.3, ease: "easeOut" }
                    }}
                    className="group cursor-pointer"
                  >
                    <Link href={model.link}>
                      <div className="relative  rounded-3xl hover:bg-gray-100 transition-all duration-300 border border-none overflow-hidden">
                        {/* Image Container */}
                        <div className="relative mb-6">
                          <div className="relative  flex items-center justify-center">
                            <Image
                              src={model.image}
                              alt={model.name}
                              width={400}
                              height={400}
                              className="object-contain transition-all duration-500 group-hover:scale-105"
                              style={{
                                mixBlendMode: 'multiply',
                                filter: 'contrast(1.1) brightness(1.05)'
                              }}
                              priority={brandIndex === 0 && modelIndex < 2}
                            />
                          </div>
                        </div>

                        {/* Model Info */}
                        <div className="text-center">
                          <h4 className="text-lg md:text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                            {model.name}
                          </h4>
                          <p className="text-sm text-gray-500 font-medium">
                            Premium Cases Available
                          </p>
                        </div>

                        {/* Subtle hover shadow */}
                        <div className="absolute inset-0 rounded-3xl shadow-none group-hover:shadow-xl transition-shadow duration-300 pointer-events-none"></div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>

              {/* Brand Separator */}
              {brandIndex < brands.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: brandIndex * 0.3 }}
                  className="mt-20 w-full h-px bg-gray-200"
                ></motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-20"
        >
          <Link href="/products">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              View All Products
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandSection;