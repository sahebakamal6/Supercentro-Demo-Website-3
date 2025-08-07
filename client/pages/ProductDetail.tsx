// import { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import { ArrowLeft, Star, ShoppingCart, Plus, Minus, Heart, Share2, Truck, Shield, RotateCcw } from "lucide-react";
// import { useCart } from "../contexts/CartContext";

// // Products data - Prices in Pakistani Rupees (PKR)
// const products = [
//   { id: 1, name: "Premium Bath Towel", price: 2500, image: "https://images.pexels.com/photos/3610006/pexels-photo-3610006.jpeg", category: "Bath Towels", rating: 5, description: "Crafted from 100% Egyptian cotton, this premium bath towel offers unmatched softness and absorbency. Perfect for daily use with quick-dry technology.", features: ["100% Egyptian Cotton", "Quick-Dry Technology", "Machine Washable", "Fade Resistant"], dimensions: "30\" x 56\"", weight: "600 GSM" },
//   { id: 2, name: "Luxury Hand Towel", price: 1250, image: "https://images.pexels.com/photos/6436292/pexels-photo-6436292.jpeg", category: "Hand Towels", rating: 5, description: "Elegant hand towel made from organic bamboo fiber. Naturally antibacterial and incredibly soft to the touch.", features: ["Organic Bamboo Fiber", "Antibacterial", "Eco-Friendly", "Ultra Soft"], dimensions: "16\" x 30\"", weight: "400 GSM" },
//   { id: 3, name: "Organic Cotton Towel", price: 1800, image: "https://images.pexels.com/photos/7319336/pexels-photo-7319336.jpeg", category: "Organic", rating: 4.8, description: "Sustainably sourced organic cotton towel perfect for sensitive skin. Chemical-free and naturally hypoallergenic.", features: ["100% Organic Cotton", "Chemical-Free", "Hypoallergenic", "GOTS Certified"], dimensions: "27\" x 52\"", weight: "500 GSM" },
//   { id: 4, name: "Egyptian Cotton Towel", price: 3500, image: "https://images.pexels.com/photos/6436293/pexels-photo-6436293.jpeg", category: "Premium", rating: 5, description: "The pinnacle of luxury - genuine Egyptian cotton with extra-long fibers for superior durability and comfort.", features: ["Extra-Long Fiber Cotton", "Superior Durability", "Luxury Grade", "Hotel Quality"], dimensions: "32\" x 58\"", weight: "750 GSM" },
//   { id: 5, name: "Quick-Dry Sport Towel", price: 980, image: "https://images.pexels.com/photos/6207512/pexels-photo-6207512.jpeg", category: "Sport", rating: 4.5, description: "Lightweight microfiber towel designed for athletes. Dries 3x faster than regular towels and compact for travel.", features: ["Microfiber Material", "3x Faster Drying", "Lightweight", "Compact Design"], dimensions: "24\" x 48\"", weight: "300 GSM" },
//   { id: 6, name: "Bamboo Fiber Towel", price: 55, image: "https://images.pexels.com/photos/6436291/pexels-photo-6436291.jpeg", category: "Eco-Friendly", rating: 4.7, description: "Sustainable bamboo fiber towel with natural antibacterial properties. Silky smooth texture and excellent absorbency.", features: ["Bamboo Fiber", "Antibacterial", "Silky Texture", "Sustainable"], dimensions: "28\" x 54\"", weight: "450 GSM" },
//   { id: 7, name: "Hotel Collection Towel", price: 95, image: "https://images.pexels.com/photos/7319335/pexels-photo-7319335.jpeg", category: "Luxury", rating: 5, description: "Professional hotel-grade towel used in 5-star establishments worldwide. Ultimate in luxury and performance.", features: ["Hotel Grade", "Professional Quality", "Luxury Feel", "Commercial Durability"], dimensions: "30\" x 56\"", weight: "650 GSM" },
//   { id: 8, name: "Microfiber Travel Towel", price: 25, image: "https://images.pexels.com/photos/6207513/pexels-photo-6207513.jpeg", category: "Travel", rating: 4.3, description: "Ultra-compact travel towel that folds to the size of a smartphone. Perfect for backpackers and frequent travelers.", features: ["Ultra Compact", "Travel Size", "Quick Pack", "Lightweight"], dimensions: "20\" x 40\"", weight: "200 GSM" },
//   { id: 9, name: "Turkish Cotton Towel", price: 75, image: "https://images.pexels.com/photos/6436294/pexels-photo-6436294.jpeg", category: "Traditional", rating: 4.9, description: "Authentic Turkish cotton towel made using traditional weaving techniques. Becomes softer with every wash.", features: ["Traditional Weaving", "Authentic Turkish Cotton", "Gets Softer Over Time", "Artisan Made"], dimensions: "29\" x 55\"", weight: "550 GSM" },
//   { id: 10, name: "Spa Collection Towel", price: 110, image: "https://images.pexels.com/photos/7319337/pexels-photo-7319337.jpeg", category: "Spa", rating: 5, description: "Professional spa-quality towel with plush pile and superior absorbency. Transform your bathroom into a luxury spa.", features: ["Spa Quality", "Plush Pile", "Professional Grade", "Luxury Experience"], dimensions: "31\" x 57\"", weight: "700 GSM" },
//   { id: 11, name: "Kids Fun Towel", price: 30, image: "https://images.pexels.com/photos/6207514/pexels-photo-6207514.jpeg", category: "Kids", rating: 4.6, description: "Colorful and fun towel designed specifically for children. Safe, soft, and easy to wash with vibrant colors.", features: ["Kid-Safe Materials", "Vibrant Colors", "Fun Design", "Easy Care"], dimensions: "24\" x 44\"", weight: "350 GSM" },
//   { id: 12, name: "Beach Towel Deluxe", price: 60, image: "https://images.pexels.com/photos/6436295/pexels-photo-6436295.jpeg", category: "Beach", rating: 4.8, description: "Extra-large beach towel with sand-resistant fabric and UV protection. Perfect for beach days and poolside lounging.", features: ["Sand Resistant", "UV Protection", "Extra Large", "Quick Dry"], dimensions: "36\" x 70\"", weight: "400 GSM" },
//   { id: 13, name: "Antibacterial Towel", price: 70, image: "https://images.pexels.com/photos/7319338/pexels-photo-7319338.jpeg", category: "Health", rating: 4.7, description: "Advanced antibacterial towel with silver ion technology. Naturally inhibits bacteria growth and odor.", features: ["Silver Ion Technology", "Antibacterial", "Odor Resistant", "Health Protection"], dimensions: "28\" x 52\"", weight: "500 GSM" },
//   { id: 14, name: "Plush Luxury Towel", price: 140, image: "https://images.pexels.com/photos/6207515/pexels-photo-6207515.jpeg", category: "Luxury", rating: 5, description: "The ultimate in towel luxury with extra-thick pile and premium materials. A truly indulgent experience.", features: ["Extra Thick Pile", "Premium Materials", "Ultimate Luxury", "Indulgent Feel"], dimensions: "33\" x 60\"", weight: "800 GSM" },
//   { id: 15, name: "Cooling Towel", price: 40, image: "https://images.pexels.com/photos/6436296/pexels-photo-6436296.jpeg", category: "Sport", rating: 4.4, description: "Innovative cooling towel that stays cool for hours. Perfect for workouts, sports, and hot weather activities.", features: ["Cooling Technology", "Stays Cool for Hours", "Workout Ready", "Heat Relief"], dimensions: "12\" x 40\"", weight: "250 GSM" },
//   { id: 16, name: "Vintage Style Towel", price: 50, image: "https://images.pexels.com/photos/7319339/pexels-photo-7319339.jpeg", category: "Vintage", rating: 4.5, description: "Classic vintage-inspired towel with retro patterns and timeless design. Adds character to any bathroom.", features: ["Vintage Design", "Retro Patterns", "Timeless Style", "Character Building"], dimensions: "26\" x 50\"", weight: "450 GSM" },
//   { id: 17, name: "Gym Workout Towel", price: 20, image: "https://images.pexels.com/photos/6207516/pexels-photo-6207516.jpeg", category: "Fitness", rating: 4.2, description: "Compact gym towel designed for intense workouts. Highly absorbent and quick-drying for maximum convenience.", features: ["Workout Optimized", "Highly Absorbent", "Compact Size", "Gym Ready"], dimensions: "16\" x 32\"", weight: "300 GSM" },
//   { id: 18, name: "Baby Soft Towel", price: 35, image: "https://images.pexels.com/photos/6436297/pexels-photo-6436297.jpeg", category: "Baby", rating: 4.9, description: "Ultra-gentle towel specially designed for babies and sensitive skin. Hypoallergenic and incredibly soft.", features: ["Baby Safe", "Hypoallergenic", "Ultra Gentle", "Sensitive Skin"], dimensions: "20\" x 30\"", weight: "300 GSM" },
//   { id: 19, name: "Designer Towel Set", price: 180, image: "https://images.pexels.com/photos/7319340/pexels-photo-7319340.jpeg", category: "Designer", rating: 5, description: "Exclusive designer towel set featuring contemporary patterns and premium materials. A statement piece for modern bathrooms.", features: ["Designer Exclusive", "Contemporary Patterns", "Statement Piece", "Modern Design"], dimensions: "30\" x 56\" (Set of 3)", weight: "600 GSM" },
//   { id: 20, name: "Quick Absorb Towel", price: 45, image: "https://images.pexels.com/photos/6207517/pexels-photo-6207517.jpeg", category: "Performance", rating: 4.6, description: "High-performance towel with advanced absorption technology. Dries you faster and more efficiently than standard towels.", features: ["Advanced Absorption", "High Performance", "Efficient Drying", "Technology Enhanced"], dimensions: "28\" x 54\"", weight: "500 GSM" }
// ];

// export default function ProductDetail() {
//   const { id } = useParams();
//   const { addToCart, getCartCount } = useCart();
//   const [product, setProduct] = useState(null);
//   const [quantity, setQuantity] = useState(1);
//   const [selectedImage, setSelectedImage] = useState(0);
//   const [isWishlisted, setIsWishlisted] = useState(false);

//   // Mock additional images for the product
//   const additionalImages = [
//     product?.image,
//     "https://images.pexels.com/photos/4239146/pexels-photo-4239146.jpeg",
//     "https://images.pexels.com/photos/6436298/pexels-photo-6436298.jpeg",
//     "https://images.pexels.com/photos/7319341/pexels-photo-7319341.jpeg"
//   ];

//   useEffect(() => {
//     const foundProduct = products.find(p => p.id === parseInt(id));
//     setProduct(foundProduct);
//   }, [id]);

//   if (!product) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
//           <Link to="/" className="text-blue-600 hover:text-blue-700">
//             Return to Home
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const handleAddToCart = () => {
//     for (let i = 0; i < quantity; i++) {
//       addToCart(product);
//     }
//     // Show success message or animation here
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <header className="bg-white shadow-sm">
//         <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//           <Link to="/" className="flex items-center space-x-2">
//             <img
//               src="https://cdn.builder.io/api/v1/image/assets%2Fdb07ba31b97d4bb9a40184320b007913%2Fe7bd705e01f742ca92f0c4b8000228cc?format=webp&width=800"
//               alt="Supercentro Casanova Logo"
//               className="w-8 h-8 object-contain"
//               style={{ mixBlendMode: 'multiply', filter: 'brightness(1.2) contrast(1.1)' }}
//             />
//             <div>
//               <div className="text-lg font-bold text-gray-800">Supercentro</div>
//               <div className="text-sm font-semibold bg-gradient-to-r from-red-600 via-blue-600 to-yellow-600 bg-clip-text text-transparent">CASANOVA</div>
//             </div>
//           </Link>
//           <Link to="/checkout" className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors">
//             <ShoppingCart size={24} />
//             {getCartCount() > 0 && (
//               <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
//                 {getCartCount()}
//               </span>
//             )}
//           </Link>
//         </div>
//       </header>

//       {/* Breadcrumb */}
//       <div className="container mx-auto px-4 py-4">
//         <div className="flex items-center space-x-2 text-sm text-gray-600">
//           <Link to="/" className="hover:text-blue-600">Home</Link>
//           <span>/</span>
//           <span className="text-gray-800">{product.name}</span>
//         </div>
//       </div>

//       {/* Product Detail */}
//       <div className="container mx-auto px-4 pb-16">
//         <div className="grid lg:grid-cols-2 gap-12">
//           {/* Product Images */}
//           <div className="space-y-4">
//             <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg">
//               <img
//                 src={additionalImages[selectedImage]}
//                 alt={product.name}
//                 className="w-full h-96 md:h-[500px] object-cover"
//               />
//               <button
//                 onClick={() => setIsWishlisted(!isWishlisted)}
//                 className={`absolute top-4 right-4 p-2 rounded-full ${
//                   isWishlisted ? 'bg-red-500 text-white' : 'bg-white text-gray-600'
//                 } shadow-lg hover:shadow-xl transition-all duration-300`}
//               >
//                 <Heart size={20} className={isWishlisted ? 'fill-current' : ''} />
//               </button>
//             </div>
            
//             {/* Thumbnail Images */}
//             <div className="grid grid-cols-4 gap-2">
//               {additionalImages.map((img, index) => (
//                 <button
//                   key={index}
//                   onClick={() => setSelectedImage(index)}
//                   className={`rounded-lg overflow-hidden border-2 ${
//                     selectedImage === index ? 'border-blue-600' : 'border-gray-200'
//                   } hover:border-blue-600 transition-colors`}
//                 >
//                   <img src={img} alt={`View ${index + 1}`} className="w-full h-20 object-cover" />
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Product Info */}
//           <div className="space-y-6">
//             <div>
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
//                   {product.category}
//                 </span>
//                 <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
//                   <Share2 size={20} />
//                 </button>
//               </div>
//               <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>
              
//               {/* Rating */}
//               <div className="flex items-center space-x-2 mb-4">
//                 <div className="flex">
//                   {[...Array(5)].map((_, i) => (
//                     <Star
//                       key={i}
//                       size={20}
//                       className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
//                     />
//                   ))}
//                 </div>
//                 <span className="text-gray-600">({product.rating}) • 127 reviews</span>
//               </div>

//               {/* Price */}
//               <div className="text-4xl font-bold text-gray-800 mb-6">PKR {product.price.toLocaleString()}</div>
//             </div>

//             {/* Description */}
//             <div>
//               <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
//               <p className="text-gray-600 leading-relaxed">{product.description}</p>
//             </div>

//             {/* Features */}
//             <div>
//               <h3 className="text-lg font-semibold text-gray-800 mb-3">Key Features</h3>
//               <ul className="grid grid-cols-2 gap-2">
//                 {product.features.map((feature, index) => (
//                   <li key={index} className="flex items-center text-sm text-gray-600">
//                     <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
//                     {feature}
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Specifications */}
//             <div className="grid grid-cols-2 gap-4 p-4 bg-gray-100 rounded-xl">
//               <div>
//                 <span className="text-sm font-medium text-gray-800">Dimensions:</span>
//                 <p className="text-sm text-gray-600">{product.dimensions}</p>
//               </div>
//               <div>
//                 <span className="text-sm font-medium text-gray-800">Weight:</span>
//                 <p className="text-sm text-gray-600">{product.weight}</p>
//               </div>
//             </div>

//             {/* Quantity & Add to Cart */}
//             <div className="space-y-4">
//               <div className="flex items-center space-x-4">
//                 <span className="text-sm font-medium text-gray-800">Quantity:</span>
//                 <div className="flex items-center border border-gray-300 rounded-lg">
//                   <button
//                     onClick={() => setQuantity(Math.max(1, quantity - 1))}
//                     className="p-2 hover:bg-gray-100 transition-colors"
//                   >
//                     <Minus size={16} />
//                   </button>
//                   <span className="px-4 py-2 text-center min-w-[60px]">{quantity}</span>
//                   <button
//                     onClick={() => setQuantity(quantity + 1)}
//                     className="p-2 hover:bg-gray-100 transition-colors"
//                   >
//                     <Plus size={16} />
//                   </button>
//                 </div>
//               </div>

//               <div className="flex flex-col sm:flex-row gap-4">
//                 <button
//                   onClick={handleAddToCart}
//                   className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
//                 >
//                   Add to Cart • PKR {(product.price * quantity).toLocaleString()}
//                 </button>
//                 <Link
//                   to="/checkout"
//                   className="flex-1 bg-gray-800 text-white py-4 px-6 rounded-xl font-semibold text-center hover:bg-gray-900 transition-colors"
//                 >
//                   Buy Now
//                 </Link>
//               </div>
//             </div>

//             {/* Trust Badges */}
//             <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
//               <div className="text-center">
//                 <Truck className="mx-auto mb-2 text-blue-600" size={24} />
//                 <div className="text-xs font-medium text-gray-800">Free Shipping</div>
//                 <div className="text-xs text-gray-600">Orders over $100</div>
//               </div>
//               <div className="text-center">
//                 <Shield className="mx-auto mb-2 text-blue-600" size={24} />
//                 <div className="text-xs font-medium text-gray-800">2 Year Warranty</div>
//                 <div className="text-xs text-gray-600">Quality guaranteed</div>
//               </div>
//               <div className="text-center">
//                 <RotateCcw className="mx-auto mb-2 text-blue-600" size={24} />
//                 <div className="text-xs font-medium text-gray-800">Easy Returns</div>
//                 <div className="text-xs text-gray-600">30-day policy</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Back Button */}
//         <div className="mt-12">
//           <Link
//             to="/"
//             className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
//           >
//             <ArrowLeft size={20} className="mr-2" />
//             Back to Products
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }
