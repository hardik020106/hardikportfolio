import { FaJava } from "react-icons/fa";
import { SiPython, SiScikitlearn, SiTensorflow, SiFastapi, SiStreamlit, SiDocker, SiGit, SiGithub, SiPostgresql, SiHuggingface, SiLangchain, SiGooglegemini, SiAnthropic, SiQdrant, SiMysql, SiPytorch } from "react-icons/si";
import type { IconType } from "react-icons";

const map: Record<string, IconType> = {
  Python: SiPython, Java: FaJava, SQL: SiMysql, "Scikit-learn": SiScikitlearn, TensorFlow: SiTensorflow,
  LangChain: SiLangchain, "Claude API": SiAnthropic, "Gemini API": SiGooglegemini, "Hugging Face": SiHuggingface,
  Qdrant: SiQdrant, PostgreSQL: SiPostgresql, FastAPI: SiFastapi, Streamlit: SiStreamlit, Docker: SiDocker,
  Git: SiGit, PyTorch: SiPytorch, GitHub: SiGithub,
};
export default function Icon({ name }: { name: string }) {
  const I = map[name];
  return I ? <I aria-hidden /> : <i className="dot" aria-hidden />;
}
