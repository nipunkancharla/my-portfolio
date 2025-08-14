import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, Code, Cpu, Github, Linkedin, Mail, ExternalLink, BookOpen } from 'lucide-react';
// To use the animations, you'll need to install framer-motion
// Run: npm install framer-motion
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import profilePhoto from './assets/profile_image.jpg'; // <-- ADD THIS LINE

// --- Particle Background Component ---
const ParticleCanvas = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let particles = [];
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const createParticle = () => {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const radius = Math.random() * 1.5 + 1;
            const dx = (Math.random() - 0.5) * 0.5;
            const dy = (Math.random() - 0.5) * 0.5;
            particles.push({ x, y, radius, dx, dy });
        };

        for (let i = 0; i < 80; i++) {
            createParticle();
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p, i) => {
                p.x += p.dx;
                p.y += p.dy;

                // Wall collision
                if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

                // Draw particle
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(129, 230, 217, 0.5)';
                ctx.fill();

                // Draw lines to nearby particles
                for (let j = i + 1; j < particles.length; j++) {
                    const dist = Math.hypot(p.x - particles[j].x, p.y - particles[j].y);
                    if (dist < 150) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(129, 230, 217, ${1 - dist / 150})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            });
            requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            particles = [];
            for (let i = 0; i < 80; i++) {
                createParticle();
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0" />;
};


// Main App Component
const App = () => {
    // --- STATE MANAGEMENT ---
    const [activeProjectTab, setActiveProjectTab] = useState('Software');
    const [activeCourseTab, setActiveCourseTab] = useState('Technical');
    const [isScrolled, setIsScrolled] = useState(false);

    // --- MOCK DATA (Replace with your actual data) ---
    const portfolioData = {
        personalInfo: {
            name: "Nipun Kancharla",
            title: "Software Developer & AI Enthusiast",
            bio: "I'm a passionate developer and student with a strong interest in building innovative software solutions and exploring the frontiers of machine learning. I thrive on turning complex problems into elegant, efficient, and user-friendly applications.",
            email: "ee22b113@smail.iitm.ac.in",
            linkedin: "https://linkedin.com/in/nipunkancharla",
            github: "https://github.com/nipunkancharla",
            photoUrl: "https://placehold.co/400x400/1a202c/718096?text=Your+Photo"
        },
        skills: [
            { name: "JavaScript (ES6+)", icon: <Code className="w-6 h-6" /> },
            { name: "React & Next.js", icon: <Code className="w-6 h-6" /> },
            { name: "Node.js & Express", icon: <Code className="w-6 h-6" /> },
            { name: "Python & Flask", icon: <Cpu className="w-6 h-6" /> },
            { name: "TensorFlow & PyTorch", icon: <Cpu className="w-6 h-6" /> },
            { name: "Scikit-learn", icon: <Cpu className="w-6 h-6" /> },
            { name: "SQL & NoSQL", icon: <Code className="w-6 h-6" /> },
            { name: "Docker & Git", icon: <Code className="w-6 h-6" /> },
        ],
        projects: {
            'Software': [
                { title: "E-commerce Platform", description: "A full-stack e-commerce website with features like product catalog, user authentication, shopping cart, and a Stripe-integrated checkout process.", tags: ["React", "Node.js", "MongoDB"], liveUrl: "#", githubUrl: "#" },
                { title: "Real-time Chat Application", description: "A web-based chat app using WebSockets for instant messaging, supporting multiple rooms and online user status.", tags: ["React", "Socket.IO", "Node.js"], liveUrl: "#", githubUrl: "#" },
            ],
            'Machine Learning': [
                { title: "Movie Recommendation System", description: "Developed a content-based and collaborative filtering recommendation engine using the MovieLens dataset.", tags: ["Python", "Pandas", "Scikit-learn"], liveUrl: "#", githubUrl: "#" },
                { title: "Spam Email Classifier", description: "A machine learning model to classify emails as spam or not spam with over 95% accuracy, using NLP techniques.", tags: ["Python", "NLTK", "Scikit-learn"], liveUrl: "#", githubUrl: "#" },
            ],
            'Deep Learning': [
                 { title: "Image Style Transfer", description: "Implementation of Neural Style Transfer using a pre-trained VGG-19 network to apply the style of one image to another.", tags: ["Python", "TensorFlow", "OpenCV"], liveUrl: "#", githubUrl: "#" },
                 { title: "Handwritten Digit Recognition", description: "A Convolutional Neural Network (CNN) trained on the MNIST dataset to recognize handwritten digits with high accuracy.", tags: ["Python", "Keras", "TensorFlow"], liveUrl: "#", githubUrl: "#" },
            ]
        },
        internships: [
            { company: "Innovatech Solutions", role: "Software Development Intern", period: "June 2024 - Aug 2024", description: "Contributed to the development of a new client-facing dashboard using React and Redux. Wrote unit tests and participated in agile development cycles." },
            { company: "Data Insights Inc.", role: "Machine Learning Intern", period: "Jan 2024 - Apr 2024", description: "Assisted the data science team in preprocessing large datasets and building predictive models. Explored feature engineering techniques to improve model performance." }
        ],
        coursework: {
            'Technical': [
                { name: 'Data Structures & Algorithms', description: 'In-depth study of fundamental data structures and algorithm design, analysis, and implementation.' },
                { name: 'Operating Systems', description: 'Core concepts of OS design, including process management, memory management, and concurrency.' },
                { name: 'Database Systems', description: 'Principles of database design, SQL, NoSQL, and transaction management.' },
                { name: 'Computer Networks', description: 'Understanding network protocols, architecture, and the layers of the internet stack.' }
            ],
            'Mathematical': [
                { name: 'Linear Algebra for ML', description: 'Focus on vectors, matrices, and decompositions essential for machine learning algorithms.' },
                { name: 'Probability & Statistics', description: 'Statistical methods, probability distributions, and hypothesis testing for data analysis.' },
                { name: 'Multivariable Calculus', description: 'Study of derivatives and integrals in multiple dimensions, core to understanding optimization.' },
                { name: 'Discrete Mathematics', description: 'Logic, set theory, graph theory, and combinatorics foundational for computer science.' }
            ]
        }
    };

    // --- EFFECTS ---
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // --- ANIMATION VARIANTS ---
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    // --- RENDER HELPER COMPONENTS ---
    const AnimatedSection = ({ id, title, children, className = '' }) => {
        const controls = useAnimation();
        const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

        useEffect(() => {
            if (inView) {
                controls.start('visible');
            }
        }, [controls, inView]);

        return (
            <motion.section
                ref={ref}
                id={id}
                className={`py-20 md:py-28 ${className}`}
                initial="hidden"
                animate={controls}
                variants={fadeInUp}
            >
                <div className="container mx-auto px-4">
                    <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-100">
                        {title}
                    </motion.h2>
                    {children}
                </div>
            </motion.section>
        );
    };

    const ProjectCard = ({ project }) => (
        <motion.div variants={fadeInUp} className="bg-slate-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out h-full flex flex-col">
            <div className="p-6 flex-grow">
                <h3 className="text-xl font-bold mb-2 text-teal-300">{project.title}</h3>
                <p className="text-slate-400 mb-4 text-sm flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                        <span key={tag} className="bg-slate-700 text-teal-300 text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
                    ))}
                </div>
            </div>
            <div className="bg-slate-800/50 p-4 flex justify-end gap-4">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-teal-300 transition-colors duration-300 flex items-center gap-2 text-sm">
                    <ExternalLink size={16} /> Live Demo
                </a>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-teal-300 transition-colors duration-300 flex items-center gap-2 text-sm">
                    <Github size={16} /> Source
                </a>
            </div>
        </motion.div>
    );

    return (
        <div className="bg-slate-900 text-slate-300 font-sans leading-relaxed">
            {/* --- Header --- */}
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
                <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <a href="#hero" className="text-2xl font-bold text-teal-300">Portfolio</a>
                    <div className="hidden md:flex items-center gap-6 text-sm">
                        <a href="#skills" className="hover:text-teal-300 transition-colors">Skills</a>
                        <a href="#projects" className="hover:text-teal-300 transition-colors">Projects</a>
                        <a href="#academics" className="hover:text-teal-300 transition-colors">Academics</a>
                        <a href="#internships" className="hover:text-teal-300 transition-colors">Experience</a>
                        <a href="#contact" className="bg-teal-500 hover:bg-teal-600 text-slate-900 font-bold py-2 px-4 rounded-lg transition-colors">Contact Me</a>
                    </div>
                </nav>
            </header>

            <main>
                {/* --- Hero Section --- */}
                <section id="hero" className="min-h-screen flex items-center relative overflow-hidden">
                    <ParticleCanvas />
                    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12 pt-24 md:pt-0 z-10">
                        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="md:w-3/5 text-center md:text-left">
                            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
                                Hi, I'm <span className="text-teal-300">{portfolioData.personalInfo.name}</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-slate-400 mb-6">{portfolioData.personalInfo.title}</p>
                            <p className="mb-8 max-w-xl mx-auto md:mx-0">{portfolioData.personalInfo.bio}</p>
                            <div className="flex justify-center md:justify-start gap-4">
                                <a href={`mailto:${portfolioData.personalInfo.email}`} className="bg-teal-500 hover:bg-teal-600 text-slate-900 font-bold py-3 px-6 rounded-lg transition-colors flex items-center gap-2">
                                    <Mail size={20} /> Get In Touch
                                </a>
                                <a href={portfolioData.personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-teal-300 p-3 rounded-full bg-slate-800 transition-colors">
                                    <Github size={24} />
                                </a>
                                <a href={portfolioData.personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-teal-300 p-3 rounded-full bg-slate-800 transition-colors">
                                    <Linkedin size={24} />
                                </a>
                            </div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="md:w-2/5 flex justify-center">
                           <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden bg-slate-800 border-4 border-teal-400/50 shadow-2xl">
                                <img src={profilePhoto} alt="Nipun Kancharla" className="w-full h-full object-cover" />
                           </div>
                        </motion.div>
                    </div>
                </section>

                {/* --- Skills Section --- */}
                <AnimatedSection id="skills" title="My Tech Stack">
                    <motion.div variants={staggerContainer} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        {portfolioData.skills.map(skill => (
                            <motion.div variants={fadeInUp} key={skill.name} className="bg-slate-800 p-6 rounded-lg flex items-center gap-4 hover:bg-slate-700/50 transition-colors duration-300">
                                <div className="text-teal-300">{skill.icon}</div>
                                <span className="font-semibold">{skill.name}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatedSection>

                {/* --- Projects Section --- */}
                <AnimatedSection id="projects" title="Featured Projects" className="bg-slate-800/40">
                    <div className="flex justify-center mb-12">
                        <div className="bg-slate-800 p-2 rounded-lg flex gap-2">
                            {Object.keys(portfolioData.projects).map(tabName => (
                                <button key={tabName} onClick={() => setActiveProjectTab(tabName)} className={`px-4 py-2 text-sm md:px-6 md:py-2.5 md:text-base font-semibold rounded-md transition-colors duration-300 ${activeProjectTab === tabName ? 'bg-teal-500 text-slate-900' : 'text-slate-300 hover:bg-slate-700'}`}>
                                    {tabName}
                                </button>
                            ))}
                        </div>
                    </div>
                    <motion.div variants={staggerContainer} className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {portfolioData.projects[activeProjectTab].map(project => (
                            <ProjectCard key={project.title} project={project} />
                        ))}
                    </motion.div>
                </AnimatedSection>

                {/* --- Academic Work Section --- */}
                <AnimatedSection id="academics" title="Academic Coursework">
                    <div className="flex justify-center mb-12">
                        <div className="bg-slate-800 p-2 rounded-lg flex gap-2">
                            {Object.keys(portfolioData.coursework).map(tabName => (
                                <button key={tabName} onClick={() => setActiveCourseTab(tabName)} className={`px-4 py-2 text-sm md:px-6 md:py-2.5 md:text-base font-semibold rounded-md transition-colors duration-300 ${activeCourseTab === tabName ? 'bg-teal-500 text-slate-900' : 'text-slate-300 hover:bg-slate-700'}`}>
                                    {tabName}
                                </button>
                            ))}
                        </div>
                    </div>
                    <motion.div variants={staggerContainer} className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {portfolioData.coursework[activeCourseTab].map(course => (
                            <motion.div variants={fadeInUp} key={course.name} className="bg-slate-800 p-6 rounded-lg">
                                <h3 className="font-bold text-teal-300 mb-2">{course.name}</h3>
                                <p className="text-slate-400 text-sm">{course.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatedSection>

                {/* --- Internships/Experience Section --- */}
                <AnimatedSection id="internships" title="Professional Experience" className="bg-slate-800/40">
                    <div className="max-w-3xl mx-auto relative">
                        <div className="absolute left-4 md:left-1/2 top-0 h-full w-0.5 bg-slate-700 -translate-x-1/2"></div>
                        {portfolioData.internships.map((item, index) => (
                           <motion.div variants={fadeInUp} key={index} className="mb-12 flex justify-between items-center w-full" style={{flexDirection: index % 2 === 0 ? 'row' : 'row-reverse'}}>
                                <div className="hidden md:block w-5/12"></div>
                                <div className="z-10 flex items-center justify-center w-8 h-8 bg-slate-900 border-4 border-teal-400 rounded-full">
                                    <Briefcase className="w-4 h-4 text-teal-400" />
                                </div>
                                <div className="bg-slate-800 p-6 rounded-lg shadow-lg w-full md:w-5/12">
                                    <p className="text-sm text-slate-400 mb-1">{item.period}</p>
                                    <h3 className="text-xl font-bold text-teal-300 mb-2">{item.role}</h3>
                                    <p className="text-md font-semibold text-slate-200 mb-3">{item.company}</p>
                                    <p className="text-slate-400 text-sm">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </AnimatedSection>

                {/* --- Contact Section --- */}
                <AnimatedSection id="contact" title="Let's Connect">
                    <div className="max-w-xl mx-auto text-center">
                        <p className="mb-8">
                            I'm currently looking for new opportunities and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>
                        <a href={`mailto:${portfolioData.personalInfo.email}`} className="inline-block bg-teal-500 hover:bg-teal-600 text-slate-900 font-bold py-4 px-8 rounded-lg transition-colors text-lg">
                            Say Hello
                        </a>
                    </div>
                </AnimatedSection>
            </main>

            {/* --- Footer --- */}
            <footer className="bg-slate-900 border-t border-slate-800">
                <div className="container mx-auto px-4 py-6 text-center text-slate-500">
                    <div className="flex justify-center gap-4 mb-4">
                       <a href={portfolioData.personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors"><Github size={24} /></a>
                       <a href={portfolioData.personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors"><Linkedin size={24} /></a>
                       <a href={`mailto:${portfolioData.personalInfo.email}`} className="hover:text-teal-300 transition-colors"><Mail size={24} /></a>
                    </div>
                    <p>&copy; {new Date().getFullYear()} {portfolioData.personalInfo.name}. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default App;
