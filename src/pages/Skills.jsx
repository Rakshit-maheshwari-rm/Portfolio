import { motion } from "motion/react";

const skills = [
    { name: "HTML", icon: "/skills/html5.svg", alt: "HTML logo" },
    { name: "CSS", icon: "/skills/css3.svg", alt: "CSS logo" },
    { name: "JavaScript", icon: "/skills/javascript.svg", alt: "JavaScript logo" },
    { name: "Bootstrap", icon: "/skills/bootstrap.svg", alt: "Bootstrap logo" },
    { name: "Tailwind CSS", icon: "/skills/tailwind.svg", alt: "Tailwind logo" },
    { name: "React.js", icon: "/skills/react.svg", alt: "React.js logo" },
    { name: "Node.js", icon: "/skills/nodejs.png", alt: "Node.js logo" },
    { name: "Express.js", icon: "/skills/express.svg", alt: "Express.js logo" },
    { name: "MongoDB", icon: "/skills/mongodb.svg", alt: "MongoDB logo" },
    { name: "Git", icon: "/skills/git.svg", alt: "Git logo" },
    { name: "GitHub", icon: "/skills/github.svg", alt: "GitHub logo" },
    { name: "VS Code", icon: "/skills/vs.svg", alt: "VS Code logo" },
    { name: "Postman", icon: "/skills/postman.svg", alt: "Postman logo" },
    { name: "Render", icon: "/skills/render.svg", alt: "Render logo" },
    { name: "REST APIs", icon: "/skills/restapi.svg", alt: "REST API logo" },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.04 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.3, ease: "easeOut" },
    },
};

function Skills() {
    return (
        <div id="skills" className="container py-5">
            <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
            >
                <h1 className="fw-bolder text-60 mt-3">My <span className="text-sub">Skills</span></h1>
                <div className="edu-title-line"></div>
                <p className="mb-0 opacity-75 mt-3">Technologies and tools I use to build modern, scalable, and efficient applications.</p>
            </motion.div>
            <motion.div
                className="d-flex flex-wrap justify-content-center gap-3 mt-5"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
            >
                {skills.map((skill) => (
                    <motion.div
                        key={skill.name}
                        className="skill-box"
                        variants={itemVariants}
                        whileHover={{ y: -4 }}
                    >
                        <img src={skill.icon} alt={skill.alt} />
                        <p>{skill.name}</p>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    )
}

export default Skills;