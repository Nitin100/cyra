'use client';

import { motion } from "framer-motion";

export default function DubaiConnectivity() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Map */}
      <div
        className="absolute inset-0 bg-center bg-no-repeat bg-cover opacity-80"
        style={{ backgroundImage: "url('/media/world-map.png')" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 py-24 gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-4">
            Dubai: International Connectivity
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed">
            The UAE is located at the crossroads between Asia, Europe and Africa.
            The UAE is also a member state in the Gulf Cooperation Council (GCC).
          </p>

          <ul className="space-y-3 text-gray-700">
            <li>• 4 hours away from <strong>31%</strong> of the world’s population (11% of global GDP)</li>
            <li>• 8 hours away from <strong>76%</strong> of the world’s population (53% of global GDP)</li>
          </ul>
        </motion.div>

        {/* RIGHT MAP VISUAL */}
        <div className="relative flex justify-center items-center">

          {/* OUTER RING – 8 HOURS */}
          <motion.div
            className="absolute w-[360px] h-[360px] md:w-[440px] md:h-[440px] rounded-full border-2 border-blue-400/70"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* INNER RING – 4 HOURS */}
          <motion.div
            className="absolute w-[220px] h-[220px] md:w-[280px] md:h-[280px] rounded-full bg-blue-300/30 border border-blue-500"
          />

          {/* DUBAI POINT */}
          <div className="relative z-10">
            <span className="block w-4 h-4 bg-orange-500 rounded-full shadow-lg" />
            <span className="absolute -inset-3 rounded-full bg-orange-400/30 animate-ping" />
          </div>

          {/* 4 HOURS LABEL */}
          <div className="absolute -top-6 left-[60%] bg-slate-800 text-white text-xs px-3 py-1 rounded shadow">
            4 hours flight
          </div>

          {/* 8 HOURS LABEL */}
          <div className="absolute top-[40%] right-[-10px] bg-slate-800 text-white text-xs px-3 py-1 rounded shadow">
            8 hours flight
          </div>
        </div>

      </div>
    </section>
  );
}
