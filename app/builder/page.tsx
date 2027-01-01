import { supabaseServer } from "@/lib/supabase";
import { createProject, removeProject, signOut } from "./actions";
import { kinds } from "./kinds";

const errors: Record<string, string> = { login: "تعذر تسجيل الدخول.", input: "تأكد من اسم المشروع ووصفه.", save: "تعذر حفظ المشروع.", delete: "تعذر حذف المشروع." };

export default async function Builder({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  const notice = error && errors[error] && <p className="notice" role="alert">{errors[error]}</p>;
  if (!user) return <main className="app-page wrap"><h1>منشئ المشاريع</h1><p>سجّل الدخول حتى تحفظ مشاريعك.</p>{notice}<form action="/auth/login" method="post"><button className="button">الدخول بحساب GitHub</button></form></main>;
  const { data: projects, error: loadError } = await supabase.from("projects").select("id,name,kind,description,updated_at").order("updated_at", { ascending: false }).limit(50);
  return <main className="app-page wrap">
    <div className="page-heading"><h1>منشئ المشاريع</h1><form action={signOut}><button className="delete-button">تسجيل الخروج</button></form></div>
    {notice}
    <div className="builder-grid">
      <section className="form-card"><h2>مشروع جديد</h2><form action={createProject}>
        <label htmlFor="name">اسم المشروع</label><input id="name" name="name" maxLength={60} required />
        <label htmlFor="kind">نوع المشروع</label><select id="kind" name="kind">{kinds.map(k => <option key={k}>{k}</option>)}</select>
        <label htmlFor="description">وصف الفكرة</label><textarea id="description" name="description" rows={6} maxLength={2000} required />
        <button className="button">حفظ المشروع</button>
      </form></section>
      <section className="projects-card"><h2>مشاريعك</h2>
        {loadError ? <p className="notice">تعذر تحميل المشاريع.</p> : !projects?.length ? <p>ما عندك مشاريع بعد.</p> :
          <div className="project-list">{projects.map(p => <article className="project-item" key={p.id}><div className="project-info"><h3>{p.name}</h3><p>{p.kind} · {p.description}</p></div><form action={removeProject}><input type="hidden" name="id" value={p.id} /><button className="delete-button">حذف</button></form></article>)}</div>}
      </section>
    </div>
  </main>;
}
