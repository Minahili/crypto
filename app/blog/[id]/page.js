"use client";

import { use, useState } from "react";
import { Search, Calendar, User, ArrowLeft } from "lucide-react";
import Link from "next/link";

// COMPLETE UNIQUE DATA FOR EACH BLOG POST
const blogPosts = {
  1: {
    id: 1,
    title: "Understanding Cryptocurrency Investment Strategies",
    author: "Junan Ahnmed",
    date: "Aug 21 2024",
    category: "Crypto",
    tags: ["crypto", "investment", "blockchain"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop",
    content: `Cryptocurrency has revolutionized the way we think about money and investments. In this comprehensive guide, we'll explore the fundamental strategies that every crypto investor should know before entering the market.

The crypto market operates 24/7, unlike traditional stock markets, which means opportunities and risks are always present. Understanding when to enter and exit positions is crucial for success.`,
    mainImage: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=500&fit=crop",
    quote: {
      text: "The best time to invest in cryptocurrency was yesterday. The second best time is now. But only if you understand what you're investing in.",
      author: "Sarah Johnson - Crypto Analyst",
    },
    sections: [
      {
        heading: "Dollar-Cost Averaging Strategy",
        content:
          "Dollar-cost averaging (DCA) is one of the most popular and safest strategies for crypto investment. Instead of investing a lump sum, you invest a fixed amount at regular intervals, reducing the impact of volatility on your portfolio.",
      },
      {
        heading: "Risk Management in Crypto",
        content:
          "Never invest more than you can afford to lose. The crypto market is highly volatile, and prices can swing dramatically in short periods. Diversification across different cryptocurrencies can help mitigate risk.",
      },
      {
        heading: "Research and Due Diligence",
        content:
          "Before investing in any cryptocurrency, thoroughly research the project. Look at the whitepaper, team members, use case, and community support. Understanding the fundamentals is key to making informed investment decisions.",
      },
    ],
  },
  
  2: {
    id: 2,
    title: "Modern UI/UX Design Trends in 2024",
    author: "Sarah Chen",
    date: "Aug 17 2024",
    category: "Design",
    tags: ["design", "ui/ux", "trends"],
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop",
    content: `The world of UI/UX design is constantly evolving, with new trends emerging every year. In 2024, we're seeing a shift towards more immersive, interactive, and personalized user experiences that prioritize accessibility and user engagement.

Designers are now focusing on creating experiences that feel natural and intuitive, while also being visually stunning and memorable.`,
    mainImage: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop",
    quote: {
      text: "Design is not just what it looks like and feels like. Design is how it works. In 2024, the best designs are invisible to the user.",
      author: "Alex Rivera - UX Director",
    },
    sections: [
      {
        heading: "Minimalist Design with Maximum Impact",
        content:
          "Less is more continues to dominate in 2024. Clean interfaces with plenty of white space, bold typography, and strategic use of color are helping users focus on what matters most. The key is removing unnecessary elements while maintaining functionality.",
      },
      {
        heading: "Dark Mode and Accessibility",
        content:
          "Dark mode is no longer just a trend—it's an expectation. Modern apps and websites must offer both light and dark themes. Additionally, designing for accessibility ensures your product reaches the widest possible audience.",
      },
      {
        heading: "Micro-interactions and Animations",
        content:
          "Subtle animations and micro-interactions are making interfaces feel more alive and responsive. From button hover effects to loading animations, these small details significantly enhance user experience and engagement.",
      },
    ],
  },

  3: {
    id: 3,
    title: "Building Scalable Web Applications with Next.js",
    author: "Mike Johnson",
    date: "Aug 15 2024",
    category: "Development",
    tags: ["development", "nextjs", "react"],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop",
    content: `Next.js has become the go-to framework for building modern web applications. Its powerful features like server-side rendering, static site generation, and API routes make it perfect for creating fast, SEO-friendly applications.

In this guide, we'll explore the best practices for building scalable applications that can handle millions of users while maintaining optimal performance.`,
    mainImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop",
    quote: {
      text: "The best code is no code at all. Every line of code is a liability. Write less, achieve more with the right framework.",
      author: "Tom Wilson - Senior Developer",
    },
    sections: [
      {
        heading: "Server-Side Rendering vs Static Generation",
        content:
          "Understanding when to use SSR and when to use SSG is crucial for performance. SSR is great for dynamic, personalized content, while SSG is perfect for content that doesn't change frequently. Next.js makes it easy to use both in the same application.",
      },
      {
        heading: "API Routes and Backend Integration",
        content:
          "Next.js API routes allow you to build your backend API within the same codebase. This simplifies development and deployment, making it easier to create full-stack applications without managing separate servers.",
      },
      {
        heading: "Performance Optimization Techniques",
        content:
          "Image optimization, code splitting, and lazy loading are essential for fast-loading applications. Next.js provides built-in tools for all of these, making performance optimization straightforward and effective.",
      },
    ],
  },

  4: {
    id: 4,
    title: "Blockchain Technology: Beyond Cryptocurrency",
    author: "Alex Rivera",
    date: "Aug 12 2024",
    category: "Crypto",
    tags: ["crypto", "blockchain", "web3"],
    image: "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=800&h=400&fit=crop",
    content: `While cryptocurrency brought blockchain into the mainstream, the technology's potential extends far beyond digital currency. From supply chain management to healthcare records, blockchain is revolutionizing how we store and share data.

This article explores the diverse applications of blockchain technology and how it's transforming various industries.`,
    mainImage: "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=800&h=500&fit=crop",
    quote: {
      text: "Blockchain is the tech. Bitcoin is merely the first mainstream manifestation of its potential.",
      author: "Marc Kenigsberg - Blockchain Expert",
    },
    sections: [
      {
        heading: "Supply Chain Transparency",
        content:
          "Blockchain enables end-to-end transparency in supply chains, allowing consumers to verify product authenticity and origin. Companies like Walmart and IBM are already using blockchain to track food products from farm to table.",
      },
      {
        heading: "Healthcare Data Management",
        content:
          "Medical records stored on blockchain can be accessed securely by authorized healthcare providers while giving patients control over their data. This improves care coordination and reduces medical errors.",
      },
      {
        heading: "Smart Contracts and Automation",
        content:
          "Smart contracts automatically execute when predefined conditions are met, eliminating intermediaries and reducing costs. They're being used in real estate, insurance, and legal agreements.",
      },
    ],
  },

  5: {
    id: 5,
    title: "The Future of Artificial Intelligence in Everyday Life",
    author: "Emily Watson",
    date: "Aug 10 2024",
    category: "Technology",
    tags: ["ai", "technology", "future"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
    content: `Artificial Intelligence is no longer a futuristic concept—it's here, and it's changing how we live, work, and interact with technology. From voice assistants to personalized recommendations, AI is becoming an integral part of our daily routines.

Let's explore how AI is shaping the present and what we can expect in the coming years.`,
    mainImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop",
    quote: {
      text: "AI is not going to replace humans. But humans who use AI will replace those who don't.",
      author: "Dr. James Lee - AI Researcher",
    },
    sections: [
      {
        heading: "AI in Personal Productivity",
        content:
          "AI-powered tools are helping people accomplish more in less time. From email sorting to calendar management, AI assistants are handling routine tasks so we can focus on creative and strategic work.",
      },
      {
        heading: "Ethical Considerations",
        content:
          "As AI becomes more prevalent, we must address concerns about privacy, bias, and job displacement. Creating ethical AI systems that benefit everyone is one of the biggest challenges facing the tech industry.",
      },
      {
        heading: "The Role of AI in Healthcare",
        content:
          "AI is revolutionizing healthcare through early disease detection, personalized treatment plans, and drug discovery. Machine learning models can analyze medical images faster and often more accurately than human doctors.",
      },
    ],
  },

  6: {
    id: 6,
    title: "Responsive Web Design Best Practices",
    author: "David Park",
    date: "Aug 08 2024",
    category: "Development",
    tags: ["development", "responsive", "css"],
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=400&fit=crop",
    content: `With users accessing websites from an ever-growing variety of devices, responsive design is no longer optional—it's essential. A well-designed responsive website adapts seamlessly to any screen size, providing an optimal user experience across all devices.

In this article, we'll cover the fundamental principles and best practices for creating truly responsive web experiences.`,
    mainImage: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=500&fit=crop",
    quote: {
      text: "Good design is obvious. Great design is transparent. Responsive design is both.",
      author: "Jessica Miller - Web Designer",
    },
    sections: [
      {
        heading: "Mobile-First Approach",
        content:
          "Starting your design with mobile devices ensures your website works well on smaller screens. Then, you can progressively enhance the experience for larger screens. This approach leads to cleaner, more efficient code.",
      },
      {
        heading: "Flexible Grids and Layouts",
        content:
          "Use CSS Grid and Flexbox to create flexible layouts that adapt to different screen sizes. Avoid fixed widths and instead use percentages or viewport units for truly responsive designs.",
      },
      {
        heading: "Optimizing Images and Media",
        content:
          "Responsive images using srcset and picture elements ensure users download appropriately sized images for their devices. This improves loading times and saves bandwidth, especially on mobile networks.",
      },
    ],
  },
};

// Function to get related posts
const getRelatedPosts = (currentPostId) => {
  const currentPost = blogPosts[currentPostId];
  if (!currentPost) return [];

  const allPosts = Object.values(blogPosts);
  const related = allPosts
    .filter((post) => post.id !== currentPostId)
    .filter(
      (post) =>
        post.category === currentPost.category ||
        post.tags.some((tag) => currentPost.tags.includes(tag))
    )
    .slice(0, 3);

  if (related.length < 3) {
    const remaining = allPosts
      .filter((post) => post.id !== currentPostId && !related.includes(post))
      .slice(0, 3 - related.length);
    return [...related, ...remaining];
  }

  return related;
};

const categories = ["Design", "Crypto", "Development", "Technology"];
const tags = ["design", "development", "ui/ux", "crypto", "blockchain", "ai"];

export default function BlogDetail({ params }) {
  // Fix for Next.js 15: Unwrap params using React.use()
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;
  
  const [searchQuery, setSearchQuery] = useState("");
  const post = blogPosts[id] || blogPosts[1];
  const relatedPosts = getRelatedPosts(parseInt(id));

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-slate-50 pt-20">
        {/* Breadcrumb */}
        <div className="bg-gradient-to-r from-slate-100/50 to-blue-50/50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-6">
            <div className="flex items-center gap-2 text-sm">
              <Link
                href="/"
                className="text-slate-600 hover:text-blue-600 transition-colors font-medium"
              >
                Home
              </Link>
              <span className="text-slate-400">/</span>
              <span className="text-slate-900 font-semibold">Blog Details</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-3 space-y-6">
              {/* Search */}
              <div className="bg-white rounded-2xl shadow-md p-5 border border-slate-100">
                <form onSubmit={handleSearch} className="relative">
                  <input
                    type="text"
                    placeholder="Search here..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-4 pr-12 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Related Posts */}
              <div className="bg-white rounded-2xl shadow-md p-5 border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-5">
                  Related Posts
                </h3>
                <div className="space-y-4">
                  {relatedPosts.map((relatedPost) => (
                    <Link
                      key={relatedPost.id}
                      href={`/blog/${relatedPost.id}`}
                      className="flex gap-3 group cursor-pointer"
                    >
                      <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden bg-slate-100">
                        <img
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-1">
                          {relatedPost.title}
                        </h4>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {relatedPost.date}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Popular Categories */}
              <div className="bg-white rounded-2xl shadow-md p-5 border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-5">
                  Popular Category
                </h3>
                <div className="space-y-2">
                  {categories.map((category, index) => (
                    <Link
                      key={index}
                      href={`/category/${category.toLowerCase()}`}
                      className="block text-slate-600 hover:text-blue-600 transition-colors font-medium text-sm py-1"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="bg-white rounded-2xl shadow-md p-5 border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-5">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <Link
                      key={index}
                      href={`/tag/${tag}`}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 rounded-full text-sm font-medium transition-all cursor-pointer"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <main className="lg:col-span-9">
              {/* Back Button */}
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors mb-6 font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>

              <article className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100">
                {/* Header */}
                <div className="p-8 md:p-10">
                  <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                    {post.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600 mb-8">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-blue-600" />
                      <span className="font-medium">By {post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      <span>{post.date}</span>
                    </div>
                  </div>

                  {/* Initial Content */}
                  <div className="prose prose-lg max-w-none text-slate-700 leading-relaxed space-y-4 mb-8">
                    {post.content.split("\n\n").map((paragraph, index) => (
                      paragraph.trim() && <p key={index}>{paragraph.trim()}</p>
                    ))}
                  </div>
                </div>

                {/* Featured Image */}
                {post.mainImage && (
                  <div className="px-8 md:px-10 mb-8">
                    <div className="rounded-2xl overflow-hidden shadow-xl">
                      <img
                        src={post.mainImage}
                        alt={post.title}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>
                )}

                {/* Quote Section */}
                {post.quote && (
                  <div className="px-8 md:px-10 mb-8">
                    <blockquote className="bg-gradient-to-r from-blue-50 to-slate-50 border-l-4 border-blue-600 p-6 md:p-8 rounded-r-2xl">
                      <p className="text-slate-700 italic leading-relaxed mb-4">
                        "{post.quote.text}"
                      </p>
                      <footer className="text-slate-900 font-semibold">
                        — {post.quote.author}
                      </footer>
                    </blockquote>
                  </div>
                )}

                {/* Additional Sections */}
                <div className="px-8 md:px-10 pb-10 space-y-6">
                  {post.sections &&
                    post.sections.map((section, index) => (
                      <div key={index} className="space-y-3">
                        {section.heading && (
                          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                            {section.heading}
                          </h2>
                        )}
                        <p className="text-slate-700 leading-relaxed">
                          {section.content}
                        </p>
                      </div>
                    ))}

                  {/* Tags */}
                  <div className="pt-6 border-t border-slate-200">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag, index) => (
                        <Link
                          key={index}
                          href={`/tag/${tag}`}
                          className="px-4 py-2 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 rounded-full text-sm font-medium transition-all"
                        >
                          #{tag}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </article>

              {/* Navigation to Previous/Next Post */}
            
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
