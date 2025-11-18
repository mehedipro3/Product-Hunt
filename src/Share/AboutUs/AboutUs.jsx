const AboutUs = () => {
  return (
    <div className="bg-base-200 min-h-screen py-16 px-5">
      <div className="max-w-5xl mx-auto">

        {/* Page Title */}
        <h1 className="text-4xl font-bold text-center mb-10">
          About <span className="text-primary">Our Team</span>
        </h1>

        {/* About the Platform */}
        <section className="bg-base-100 shadow-lg rounded-xl p-8 mb-14">
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="leading-7 opacity-90">
            We are building a modern Product Hunt–style platform where users can
            discover innovative tech products — including web apps, AI tools, 
            software, games, and mobile applications.  
            Our goal is to empower creators to showcase their products while giving
            users a smooth experience to upvote, review, and interact with the 
            latest innovations in technology.
          </p>

          <p className="leading-7 opacity-90 mt-4">
            The platform features product moderation, user roles, paid premium 
            features, secure authentication, and a clean, responsive design — all 
            built with the MERN stack.
          </p>
        </section>

        {/* Team Section */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold mb-6">Meet Our Team</h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            <div className="p-6 bg-base-100 shadow rounded-xl">
              <h3 className="font-bold text-lg">Shishir Mondal</h3>
              <p className="text-sm opacity-70">ID: 22235103052</p>
              <p className="mt-2 font-medium text-primary">Team Leader</p>
            </div>

            <div className="p-6 bg-base-100 shadow rounded-xl">
              <h3 className="font-bold text-lg">Mehedi Hasan Ratul</h3>
              <p className="text-sm opacity-70">ID: 22235103064</p>
              <p className="mt-2 font-medium text-primary">Design & Frontend Developer</p>
            </div>

            <div className="p-6 bg-base-100 shadow rounded-xl">
              <h3 className="font-bold text-lg">Md Iqbal Hasan</h3>
              <p className="text-sm opacity-70">ID: 22235103053</p>
              <p className="mt-2 font-medium text-primary">Database Administrator</p>
            </div>

            <div className="p-6 bg-base-100 shadow rounded-xl">
              <h3 className="font-bold text-lg">Md Arif Hossain</h3>
              <p className="text-sm opacity-70">ID: 22235103062</p>
              <p className="mt-2 font-medium text-primary">Backend Developer</p>
            </div>

            <div className="p-6 bg-base-100 shadow rounded-xl">
              <h3 className="font-bold text-lg">Amina Islam Katha</h3>
              <p className="text-sm opacity-70">ID: 22235103056</p>
              <p className="mt-2 font-medium text-primary">QA Tester</p>
            </div>

          </div>
        </section>

        {/* Career Invitation Section */}
        <section className="bg-base-100 shadow-lg rounded-xl p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Join Us</h2>
          <p className="opacity-90 leading-7 max-w-2xl mx-auto">
            We're creating space for passionate developers who love building modern 
            web applications. If you're excited about MongoDB, Express.js, React.js, 
            and Node.js, this is the perfect place to grow, collaborate, and push 
            technology forward.
          </p>
        </section>

      </div>
    </div>
  );
};

export default AboutUs;
