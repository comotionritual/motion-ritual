"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut, Plus, Save, Trash2 } from "lucide-react";

type Portfolio = {
  id: string; title: string; slug: string; category: string; client: string; description: string; imageUrl: string; videoUrl: string | null; featured: boolean;
};
type Testimonial = {
  id: string; name: string; role: string; company: string; quote: string; published: boolean;
};
type Service = {
  id: string; title: string; slug: string; summary: string; description: string; priceLabel: string; sortOrder: number; active: boolean;
};

type Props = {
  stats: { contacts: number; bookings: number; portfolio: number; testimonials: number; services: number };
  contacts: Array<{ id: string; name: string; email: string; company: string | null; message: string; createdAt: string }>;
  bookings: Array<{ id: string; name: string; email: string; projectType: string; budget: string; preferredDate: string; projectBrief: string }>;
  initialPortfolio: Portfolio[];
  initialTestimonials: Testimonial[];
  initialServices: Service[];
};

const blankPortfolio: Omit<Portfolio, "id"> = { title: "", slug: "", category: "", client: "", description: "", imageUrl: "", videoUrl: "", featured: false };
const blankTestimonial: Omit<Testimonial, "id"> = { name: "", role: "", company: "", quote: "", published: true };
const blankService: Omit<Service, "id"> = { title: "", slug: "", summary: "", description: "", priceLabel: "Custom quote", sortOrder: 0, active: true };

export function AdminDashboard(props: Props) {
  const router = useRouter();
  const [portfolio, setPortfolio] = useState(props.initialPortfolio);
  const [testimonials, setTestimonials] = useState(props.initialTestimonials);
  const [services, setServices] = useState(props.initialServices);
  const [portfolioDraft, setPortfolioDraft] = useState(blankPortfolio);
  const [testimonialDraft, setTestimonialDraft] = useState(blankTestimonial);
  const [serviceDraft, setServiceDraft] = useState(blankService);
  const [message, setMessage] = useState("");

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function save<T>(kind: "portfolio" | "testimonials" | "services", item: T) {
    setMessage("");
    const record = item as T & { id?: string };
    const res = await fetch(`/api/admin/${kind}${record.id ? `/${record.id}` : ""}`, {
      method: record.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item)
    });
    const json = await res.json();
    if (!res.ok) {
      setMessage(json.message || "Save failed.");
      return;
    }
    setMessage("Saved. Public pages now reflect this change.");
    router.refresh();
    return json.item;
  }

  async function remove(kind: "portfolio" | "testimonials" | "services", id: string) {
    setMessage("");
    const res = await fetch(`/api/admin/${kind}/${id}`, { method: "DELETE" });
    if (!res.ok) {
      setMessage("Delete failed.");
      return false;
    }
    setMessage("Deleted. Public pages now reflect this change.");
    router.refresh();
    return true;
  }

  return (
    <div className="admin-shell">
      <div className="admin-top">
        <div>
          <p className="eyebrow">Secure Dashboard</p>
          <h1>Motion Ritual Admin</h1>
        </div>
        <button className="secondary-button" onClick={logout} type="button"><LogOut size={18} />Sign Out</button>
      </div>

      <div className="stats-grid">
        {Object.entries(props.stats).map(([key, value]) => <div className="stat" key={key}><strong>{value}</strong><span>{key}</span></div>)}
      </div>
      {message && <p className="form-message">{message}</p>}

      <section className="admin-section">
        <h2>Contact Submissions</h2>
        <div className="table-wrap"><table><tbody>{props.contacts.map((item) => <tr key={item.id}><td>{item.name}<br /><small>{item.email}</small></td><td>{item.company || "Independent"}</td><td>{item.message}</td><td>{item.createdAt}</td></tr>)}</tbody></table></div>
      </section>

      <section className="admin-section">
        <h2>Booking Requests</h2>
        <div className="table-wrap"><table><tbody>{props.bookings.map((item) => <tr key={item.id}><td>{item.name}<br /><small>{item.email}</small></td><td>{item.projectType}</td><td>{item.budget}</td><td>{item.preferredDate}</td><td>{item.projectBrief}</td></tr>)}</tbody></table></div>
      </section>

      <section className="admin-section">
        <h2>Portfolio Management</h2>
        <PortfolioEditor draft={portfolioDraft} setDraft={setPortfolioDraft} onSave={async () => { const item = await save("portfolio", portfolioDraft); if (item) { setPortfolio([item, ...portfolio]); setPortfolioDraft(blankPortfolio); } }} />
        {portfolio.map((item, index) => <PortfolioEditor key={item.id} draft={item} setDraft={(next) => setPortfolio(portfolio.map((p, i) => i === index ? next as Portfolio : p))} onSave={() => save("portfolio", item)} onDelete={async () => { if (await remove("portfolio", item.id)) setPortfolio(portfolio.filter((p) => p.id !== item.id)); }} />)}
      </section>

      <section className="admin-section">
        <h2>Testimonials Management</h2>
        <TestimonialEditor draft={testimonialDraft} setDraft={setTestimonialDraft} onSave={async () => { const item = await save("testimonials", testimonialDraft); if (item) { setTestimonials([item, ...testimonials]); setTestimonialDraft(blankTestimonial); } }} />
        {testimonials.map((item, index) => <TestimonialEditor key={item.id} draft={item} setDraft={(next) => setTestimonials(testimonials.map((p, i) => i === index ? next as Testimonial : p))} onSave={() => save("testimonials", item)} onDelete={async () => { if (await remove("testimonials", item.id)) setTestimonials(testimonials.filter((p) => p.id !== item.id)); }} />)}
      </section>

      <section className="admin-section">
        <h2>Service Management</h2>
        <ServiceEditor draft={serviceDraft} setDraft={setServiceDraft} onSave={async () => { const item = await save("services", serviceDraft); if (item) { setServices([...services, item]); setServiceDraft(blankService); } }} />
        {services.map((item, index) => <ServiceEditor key={item.id} draft={item} setDraft={(next) => setServices(services.map((p, i) => i === index ? next as Service : p))} onSave={() => save("services", item)} onDelete={async () => { if (await remove("services", item.id)) setServices(services.filter((p) => p.id !== item.id)); }} />)}
      </section>
    </div>
  );
}

function Actions({ onSave, onDelete }: { onSave: () => void; onDelete?: () => void }) {
  return <div className="editor-actions"><button className="primary-button" type="button" onClick={onSave}>{onDelete ? <Save size={16} /> : <Plus size={16} />}{onDelete ? "Update" : "Create"}</button>{onDelete && <button className="danger-button" type="button" onClick={onDelete}><Trash2 size={16} />Delete</button>}</div>;
}

function PortfolioEditor({ draft, setDraft, onSave, onDelete }: { draft: Omit<Portfolio, "id"> | Portfolio; setDraft: (item: Omit<Portfolio, "id"> | Portfolio) => void; onSave: () => void; onDelete?: () => void }) {
  return <div className="editor-grid"><input aria-label="Title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /><input aria-label="Slug" value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} /><input aria-label="Category" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} /><input aria-label="Client" value={draft.client} onChange={(e) => setDraft({ ...draft, client: e.target.value })} /><input aria-label="Image URL" value={draft.imageUrl} onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })} /><input aria-label="Video URL" value={draft.videoUrl || ""} onChange={(e) => setDraft({ ...draft, videoUrl: e.target.value })} /><textarea aria-label="Description" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /><label className="check"><input type="checkbox" checked={draft.featured} onChange={(e) => setDraft({ ...draft, featured: e.target.checked })} /> Featured</label><Actions onSave={onSave} onDelete={onDelete} /></div>;
}

function TestimonialEditor({ draft, setDraft, onSave, onDelete }: { draft: Omit<Testimonial, "id"> | Testimonial; setDraft: (item: Omit<Testimonial, "id"> | Testimonial) => void; onSave: () => void; onDelete?: () => void }) {
  return <div className="editor-grid"><input aria-label="Name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /><input aria-label="Role" value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value })} /><input aria-label="Company" value={draft.company} onChange={(e) => setDraft({ ...draft, company: e.target.value })} /><textarea aria-label="Quote" value={draft.quote} onChange={(e) => setDraft({ ...draft, quote: e.target.value })} /><label className="check"><input type="checkbox" checked={draft.published} onChange={(e) => setDraft({ ...draft, published: e.target.checked })} /> Published</label><Actions onSave={onSave} onDelete={onDelete} /></div>;
}

function ServiceEditor({ draft, setDraft, onSave, onDelete }: { draft: Omit<Service, "id"> | Service; setDraft: (item: Omit<Service, "id"> | Service) => void; onSave: () => void; onDelete?: () => void }) {
  return <div className="editor-grid"><input aria-label="Title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /><input aria-label="Slug" value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} /><input aria-label="Price label" value={draft.priceLabel} onChange={(e) => setDraft({ ...draft, priceLabel: e.target.value })} /><input aria-label="Sort order" type="number" value={draft.sortOrder} onChange={(e) => setDraft({ ...draft, sortOrder: Number(e.target.value) })} /><textarea aria-label="Summary" value={draft.summary} onChange={(e) => setDraft({ ...draft, summary: e.target.value })} /><textarea aria-label="Description" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /><label className="check"><input type="checkbox" checked={draft.active} onChange={(e) => setDraft({ ...draft, active: e.target.checked })} /> Active</label><Actions onSave={onSave} onDelete={onDelete} /></div>;
}
