import React from "react";
import { Facebook, Instagram, Twitter, Globe, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const TEAM_MEMBERS = [
  {
    name: "Er. Aashis Aryal",
    role: "Co-founder",
    image: "/img1.jfif",
    socials: { fb: "#", ig: "#", tw: "#", web: "#", li: "#" },
  },
  {
    name: "Er. Sagar Gaire",
    role: "Co-founder",
    image: "/img2.jfif",
    socials: { fb: "#", ig: "#", tw: "#", web: "#", li: "#" },
  },
  {
    name: "Bhoj Raj Bist",
    role: "OSM Lead",
    image: "img3.jpg",
    socials: { fb: "#", ig: "#", tw: "#", web: "#", li: "#" },
  },
];

const Team: React.FC = () => {
  return (
    <section
      id="team"
      className="py-24 bg-white dark:bg-[#0a0a0a] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black text-center mb-16 font-jakarta text-slate-900 dark:text-white"
        >
          Team Members
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-xl mb-6 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 aspect-[4/5]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-[#00B300] mb-1 font-jakarta">
                  {member.name}
                </h3>
                <p className="text-slate-500 dark:text-white/40 text-sm font-medium mb-4">
                  {member.role}
                </p>
                <div className="flex justify-center items-center gap-4">
                  <a
                    href={member.socials.fb}
                    className="text-slate-900 dark:text-white hover:text-[#00B300] transition-colors"
                  >
                    <Facebook className="w-5 h-5 fill-current" />
                  </a>
                  <a
                    href={member.socials.ig}
                    className="text-slate-900 dark:text-white hover:text-[#00B300] transition-colors"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href={member.socials.tw}
                    className="text-slate-900 dark:text-white hover:text-[#00B300] transition-colors"
                  >
                    <Twitter className="w-5 h-5 fill-current" />
                  </a>
                  <a
                    href={member.socials.web}
                    className="text-slate-900 dark:text-white hover:text-[#00B300] transition-colors"
                  >
                    <Globe className="w-5 h-5" />
                  </a>
                  <a
                    href={member.socials.li}
                    className="text-slate-900 dark:text-white hover:text-[#00B300] transition-colors"
                  >
                    <Linkedin className="w-5 h-5 fill-current" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
