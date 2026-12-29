/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  async redirects() {
    // Addresses from the first version keep working.
    return [
      { source: '/singup', destination: '/register', permanent: true },
      { source: '/add-tutor', destination: '/dashboard/tutor-profile', permanent: true },
      { source: '/my-tutor', destination: '/dashboard/teaching', permanent: true },
      { source: '/my-booking-sessions', destination: '/dashboard/lessons', permanent: true },
      { source: '/profile', destination: '/dashboard/account', permanent: true },
      { source: '/dashboard', destination: '/dashboard/lessons', permanent: false },
      { source: '/admin', destination: '/admin/tutors', permanent: false },
    ];
  },
};

export default nextConfig;
