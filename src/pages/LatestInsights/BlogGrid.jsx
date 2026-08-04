import { motion } from "framer-motion";
import BlogCard from "./BlogCard";
import { blogs } from "./blogData";

export default function BlogGrid() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.12,
          },
        },
      }}
      className="
        grid
        gap-8
        md:grid-cols-2
        xl:grid-cols-3
      "
    >
      {blogs.slice(0, 3).map((blog) => (
        <motion.div
          key={blog.id}
          variants={{
            hidden: {
              opacity: 0,
              y: 30,
            },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.5,
              },
            },
          }}
        >
          <BlogCard {...blog} />
        </motion.div>
      ))}
    </motion.div>
  );
}