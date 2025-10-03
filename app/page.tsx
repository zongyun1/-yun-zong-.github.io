import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 p-6">
      <div className="max-w-3xl mx-auto text-center">

        {/* 头像 */}
        <div className="flex justify-center mb-4">
          <Image
            src="/yun.jpg"
            alt="Yun Zong"
            width={120}
            height={120}
            className="rounded-full border-2 border-gray-300"
          />
        </div>

        <h1 className="text-4xl font-bold mb-2">Yun Zong</h1>
        <p className="text-sm text-gray-500 mb-4">
          Robotics MS @ University of Minnesota | zong0043@umn.edu | 📞 763-388-7738
        </p>

        {/* 教育背景 */}
        <section className="mb-6 text-left">
          <h2 className="text-2xl font-semibold">🎓 Education</h2>
          <ul className="list-disc pl-5 mt-2 text-sm">
            <li>University of Minnesota – MS in Robotics (Sep 2025 – Present)</li>
            <li>Guilin University of Electronic Technology – BS in Computer Science (Jun 2025, GPA: 3.74)</li>
          </ul>
        </section>

        {/* 工作经历 */}
        <section className="mb-6 text-left">
          <h2 className="text-2xl font-semibold">💼 Experience</h2>
          <h3 className="font-bold mt-2">PathOn AI – Software Engineer</h3>
          <ul className="list-disc pl-5 text-sm">
            <li>Built scalable Python evaluation framework (4,700+ web agent trajectories)</li>
            <li>Automated LLM pipelines ({'>'}90% agreement with human labels)</li>
            <li>Co-authored NeurIPS 2025 Workshop paper: WebGraphEval</li>
          </ul>

          <h3 className="font-bold mt-4">Lehigh University – Research Assistant</h3>
          <ul className="list-disc pl-5 text-sm">
            <li>Built real-time ML diagnosis pipeline for retinal diseases (30 FPS)</li>
            <li>Deployed on AWS EKS, 1K+ daily requests, 99.9% uptime</li>
          </ul>
        </section>

        {/* 项目 */}
        <section className="mb-6 text-left">
          <h2 className="text-2xl font-semibold">🚀 Projects</h2>
          <h3 className="font-bold mt-2">Digital Currency Exchange Platform</h3>
          <ul className="list-disc pl-5 text-sm">
            <li>GoZero microservices (20K+ TPS), Vue3 + TradingView UI</li>
            <li>JWT auth, RBAC, wallet segregation (100K+ users)</li>
            <li>Deployed via Kubernetes on AWS EKS (99.99% uptime)</li>
          </ul>

          <h3 className="font-bold mt-4">Social Media Feed System</h3>
          <ul className="list-disc pl-5 text-sm">
            <li>Real-time updates via WebSockets (100K+ concurrent users)</li>
            <li>Optimized GraphQL APIs, MongoDB + RabbitMQ backend</li>
          </ul>
        </section>

        {/* 发表 */}
        <section className="mb-6 text-left">
          <h2 className="text-2xl font-semibold">📚 Publications</h2>
          <ul className="list-disc pl-5 text-sm mt-2">
            <li>SegImgNet – AAAI Workshop 2025</li>
            <li>WebGraphEval – NeurIPS Workshop submission 2025</li>
          </ul>
        </section>

        {/* 技能 */}
        <section className="mb-6 text-left">
          <h2 className="text-2xl font-semibold">🛠 Skills</h2>
          <p className="text-sm mt-2">
            Python, C++, Java, Golang, JavaScript, SQL <br />
            PyTorch, TensorFlow, Flask, Vue, GoZero, GraphQL <br />
            PostgreSQL, MongoDB, Redis <br />
            AWS, Kubernetes, Docker
          </p>
        </section>

        {/* 链接 */}
        <footer className="mt-8">
          <Link href="https://github.com/zongyun1" className="text-blue-600 hover:underline mr-4">GitHub</Link>
          <Link href="https://www.linkedin.com/in/yun-zong-540844383/" className="text-blue-600 hover:underline">LinkedIn</Link>
        </footer>
      </div>
    </main>
  );
}
