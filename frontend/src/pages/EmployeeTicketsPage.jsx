import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import SidebarLayout from "../components/SidebarLayout";
import client from "../api/client";
import getApiErrorMessage from "../utils/getApiErrorMessage";
import { useAuth } from "../context/AuthContext";

const categoryOptions = [
  { value: "complaint_against_manager", label: "Complaint Against Manager" },
  { value: "leave_issue", label: "Leave Issue" },
  { value: "payroll_issue", label: "Payroll Issue" },
  { value: "policy_question", label: "Policy Question" },
  { value: "technical_support", label: "Technical Support" },
  { value: "other", label: "Other" }
];

const emptyTicket = {
  category: "",
  priority: "",
  subject: "",
  description: ""
};

const EmployeeTicketsPage = () => {
  const [tickets, setTickets] = useState([]);
  const [ticketss, setTicketss] = useState([]);
  const [form, setForm] = useState(emptyTicket);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

   const { user } = useAuth();

   const navItems = [
    { to: "/employee", label: "Dashboard" },
    { to: "/employee/apply", label: "Ouverture Dossiers" },
    { to: "/employee/history", label: "Liste de Dossiers" },
    { to: "/employee/analytics", label: "Rapport" },
    { to: "/employee/tickets", label: "Message" }
  ];

   const navItemst = [
    { to: "/employee", label: "Dashboard" },
    { to: "/employee/history", label: "Liste Dossiers" },
    { to: "/employee/analytics", label: "Rapport" },
    { to: "/employee/tickets", label: "Message" }
  ];


  const navItemsfac = [
    { to: "/employee/history", label: "Liste de Dossiers" },
    { to: "/bpafac", label: "En attente de BPA" },
    { to: "/bcfac", label: "En attente de BC" },
    { to: "/factures", label: "Factures" },
    { to: "/releves", label: "Relevés" },
    { to: "/employee/tickets", label: "Message" }
  ];


   const navItemsc = [
    { to: "/employee/history", label: "Liste de Dossiers" },
    { to: "/factures", label: "Factures" },
    { to: "/releves", label: "Relevés" },
    { to: "/employee/tickets", label: "Message" }
  ];

  const navItemsa = [
    { to: "/admin/analytics", label: "Suivi des Dossiers" },
    { to: "/admin/user", label: "Gestion Utilisateurs" },
    { to: "/bpafac", label: "En attente de BPA" },
    { to: "/bcfac", label: "En attente de BC" },
    { to: "/factures", label: "Factures" },
    { to: "/releves", label: "Relevés" },
    { to: "/assurance", label: "Assurances" },
    { to: "/exo", label: "Exo" },
    { to: "/declaration", label: "Declaration" },
    { to: "/regul", label: "Regularisation" },
    { to: "/bae", label: "BAE" },
    { to: "/admin/tickets", label: "Messages" }
  ];


   const navItemsl = [
    { to: "/employee", label: "Dashboard" },
    { to: "/employee/apply", label: "Ouverture Dossiers" },
    { to: "/employee/history", label: "Liste de Dossiers" },
    { to: "/employee/analytics", label: "Rapport" },
    { to: "/employee/client", label : "Gestion des Clients" },
    { to: "/employee/fournisseurs", label : "Gestion des Fournisseurs" },
    { to: "/assurance", label: "Assurances" },
    { to: "/exo", label: "Exo" },
    { to: "/declaration", label: "Declaration" },
    { to: "/regul", label: "Regularisation" },
    { to: "/bae", label: "BAE" },
    { to: "/bpafac", label: "En attente de BPA" },
    { to: "/bcfac", label: "En attente de BC" },
    { to: "/factures", label: "Factures" },
    { to: "/releves", label: "Relevés" },
    { to: "/employee/tickets", label: "Message" },
  ];

  const navItemsd = [
    { to: "/employee/history", label: "Liste de Dossiers" },
    { to: "/assurance", label: "Assurances" },
    { to: "/exo", label: "Exo" },
    { to: "/declaration", label: "Declaration" },
    { to: "/regul", label: "Regularisation" },
    { to: "/bae", label: "BAE" },
    { to: "/employee/tickets", label: "Message" }
  ];

  const loadTickets = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await client.get("/tickets/my");
      setTickets(data.tickets || []);
    } catch (err) {
      const msg = getApiErrorMessage(err, "Unable to fetch tickets");
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const loadTicketss = async () => {
    setLoading(true);
    setError("");
    try {
      const query = statusFilter === "all" ? "" : `?status=${statusFilter}`;
      const { data } = await client.get(`/tickets/all${query}`);
      setTicketss(data.tickets || []);
    } catch (err) {
      const msg = getApiErrorMessage(err, "Unable to fetch tickets");
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
    loadTicketss();
  }, [statusFilter]);

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submitTicket = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await client.post("/tickets", form);
      toast.success("Ticket submitted to admin");
      setForm(emptyTicket);
      await loadTickets();
    } catch (err) {
      const msg = getApiErrorMessage(err, "Failed to submit ticket");
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
     <>

     {user.poste === "Secretaire" ?
     <SidebarLayout title="Envoi de Demande" items={navItems}>
      <div className="grid gap-4 md:grid-cols-2">

      <section className="glass-card p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Toutes les demandes</h2>
         <select
            className="field w-full max-w-[240px]"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Toutes les Demandes</option>
            <option value="Accordée">Accordée</option>
            <option value="En_attente">En attente</option>
            <option value="Rejetée">Rejetée</option>
          </select> 
        </div>

        {error && <p className="mb-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}
        {loading ? (
          <p className="text-slate-500">chargement des Messages...</p>
        ) : ticketss.length === 0 ? (
          <p className="text-slate-500">Pas de Messages disponibles.</p>
        ) : (
          <div className="space-y-3">
            {ticketss.map((ticket) => (
              <article key={ticket._id} className="rounded-xl border border-slate-200/80 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-slate-800">{ticket.subject}</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                   {/** <span className="rounded-full bg-cyan-100 px-2 py-1 capitalize text-cyan-700">
                      {ticket.category.replaceAll("_", " ")}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2 py-1 capitalize text-amber-700">
                      {ticket.priority}
                    </span>
                     */}
                    <span className="rounded-full bg-slate-100 px-2 py-1 capitalize text-slate-700">
                      {ticket.status.replaceAll("_", " ")}
                    </span> par {ticket.repliedByAdminName}
                  </div>
                </div>
                <p className="text-sm text-slate-600">
                  <span className="font-semibold">Employee:</span> {ticket.employeeName} ({ticket.employeeEmail})
                </p>
                <p className="mt-2 text-sm text-slate-700">{ticket.description}</p>

                {ticket.adminReply && (
                  <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm">
                    <p className="font-semibold text-emerald-700">Reponse de: {ticket.repliedByAdminName}</p>
                    <p className="text-emerald-800">{ticket.adminReply}</p>
                  </div>
                )}

                
              </article>
            ))}
          </div>
        )}
      </section>




       <section className="glass-card p-4 sm:p-5">
        <h2 className="mb-2 text-xl font-bold">Message</h2>
        <p className="mb-4 text-sm text-slate-500">
          Adressez une demande au Responsable concernant le traitement d'un dossier.
        </p>
        {error && <p className="mb-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}

        <form onSubmit={submitTicket} className="grid gap-3 mb-5 md:grid-cols-2">
         {/** 
           <select className="field" name="category" value={form.category} onChange={onChange}>
            {categoryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select className="field" name="priority" value={form.priority} onChange={onChange}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          */}

          <input
            className="field md:col-span-2"
            name="subject"
            placeholder="Objet"
            value={form.subject}
            onChange={onChange}
            required
          />

          <textarea
            className="field md:col-span-2"
            name="description"
            rows="5"
            placeholder="Detail de la Demande"
            value={form.description}
            onChange={onChange}
            required
          />

          <button type="submit" className="btn-primary md:col-span-2 md:w-fit" disabled={submitting}>
            {submitting ? "Envoi..." : "Envoyer"}
          </button>
        </form>

        <div className="glass-card mb-5 p-4 sm:p-5">
        <h2 className="mb-3 text-xl font-bold">Mes Demandes</h2>
        {loading ? (
          <p className="text-slate-500">Chargement...</p>
        ) : tickets.length === 0 ? (
          <p className="text-slate-500">Pas de Demandes.</p>
        ) : (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <article key={ticket._id} className="rounded-xl border border-slate-200/80 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-800">{ticket.subject}</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    
                    {/** <span className="rounded-full bg-sky-100 px-2 py-1 capitalize text-sky-700">
                      {ticket.category.replaceAll(" ", " ")}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2 py-1 capitalize text-amber-700">
                      {ticket.priority}
                    </span>

                     */}
                    <span className="rounded-full bg-slate-100 px-2 py-1 capitalize text-slate-700">
                      {ticket.status.replaceAll(" ", " ")}
                    </span> par {ticket.repliedByAdminName}
                    
                  </div>
                </div>
                <p className="mb-3 text-sm text-slate-600">{ticket.description}</p>

                {ticket.adminReply ? (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm">
                    <p className="font-semibold text-emerald-700">
                     Reponse de {ticket.repliedByAdminName ? `(${ticket.repliedByAdminName})` : ""}
                    </p>
                    <p className="text-emerald-800">{ticket.adminReply}</p>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    En attente de réponse.</p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>

        
      </section>

      </div>
    </SidebarLayout> 




    : user.poste === "Declarant" ?


    <SidebarLayout title="Envoi de Demande" items={navItemsd}>
      <div className="grid gap-4 md:grid-cols-2">

      <section className="glass-card p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Toutes les demandes</h2>
         <select
            className="field w-full max-w-[240px]"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Toutes les Demandes</option>
            <option value="Accordée">Accordée</option>
            <option value="En_attente">En attente</option>
            <option value="Rejetée">Rejetée</option>
          </select> 
        </div>

        {error && <p className="mb-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}
        {loading ? (
          <p className="text-slate-500">chargement des Messages...</p>
        ) : ticketss.length === 0 ? (
          <p className="text-slate-500">Pas de Messages disponibles.</p>
        ) : (
          <div className="space-y-3">
            {ticketss.map((ticket) => (
              <article key={ticket._id} className="rounded-xl border border-slate-200/80 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-slate-800">{ticket.subject}</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                   {/** <span className="rounded-full bg-cyan-100 px-2 py-1 capitalize text-cyan-700">
                      {ticket.category.replaceAll("_", " ")}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2 py-1 capitalize text-amber-700">
                      {ticket.priority}
                    </span>
                     */}
                    <span className="rounded-full bg-slate-100 px-2 py-1 capitalize text-slate-700">
                      {ticket.status.replaceAll("_", " ")}
                    </span> par {ticket.repliedByAdminName}
                  </div>
                </div>
                <p className="text-sm text-slate-600">
                  <span className="font-semibold">Employee:</span> {ticket.employeeName} ({ticket.employeeEmail})
                </p>
                <p className="mt-2 text-sm text-slate-700">{ticket.description}</p>

                {ticket.adminReply && (
                  <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm">
                    <p className="font-semibold text-emerald-700">Reponse de: {ticket.repliedByAdminName}</p>
                    <p className="text-emerald-800">{ticket.adminReply}</p>
                  </div>
                )}

                
              </article>
            ))}
          </div>
        )}
      </section>




       <section className="glass-card p-4 sm:p-5">
        <h2 className="mb-2 text-xl font-bold">Message</h2>
        <p className="mb-4 text-sm text-slate-500">
          Adressez une demande au Responsable concernant le traitement d'un dossier.
        </p>
        {error && <p className="mb-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}

        <form onSubmit={submitTicket} className="grid gap-3 mb-5 md:grid-cols-2">
         {/** 
           <select className="field" name="category" value={form.category} onChange={onChange}>
            {categoryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select className="field" name="priority" value={form.priority} onChange={onChange}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          */}

          <input
            className="field md:col-span-2"
            name="subject"
            placeholder="Objet"
            value={form.subject}
            onChange={onChange}
            required
          />

          <textarea
            className="field md:col-span-2"
            name="description"
            rows="5"
            placeholder="Detail de la Demande"
            value={form.description}
            onChange={onChange}
            required
          />

          <button type="submit" className="btn-primary md:col-span-2 md:w-fit" disabled={submitting}>
            {submitting ? "Envoi..." : "Envoyer"}
          </button>
        </form>

        <div className="glass-card mb-5 p-4 sm:p-5">
        <h2 className="mb-3 text-xl font-bold">Mes Demandes</h2>
        {loading ? (
          <p className="text-slate-500">Chargement...</p>
        ) : tickets.length === 0 ? (
          <p className="text-slate-500">Pas de Demandes.</p>
        ) : (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <article key={ticket._id} className="rounded-xl border border-slate-200/80 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-800">{ticket.subject}</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    
                    {/** <span className="rounded-full bg-sky-100 px-2 py-1 capitalize text-sky-700">
                      {ticket.category.replaceAll(" ", " ")}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2 py-1 capitalize text-amber-700">
                      {ticket.priority}
                    </span>

                     */}
                    <span className="rounded-full bg-slate-100 px-2 py-1 capitalize text-slate-700">
                      {ticket.status.replaceAll(" ", " ")}
                    </span> par {ticket.repliedByAdminName}
                    
                  </div>
                </div>
                <p className="mb-3 text-sm text-slate-600">{ticket.description}</p>

                {ticket.adminReply ? (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm">
                    <p className="font-semibold text-emerald-700">
                     Reponse de {ticket.repliedByAdminName ? `(${ticket.repliedByAdminName})` : ""}
                    </p>
                    <p className="text-emerald-800">{ticket.adminReply}</p>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    En attente de réponse.</p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>

        
      </section>

      </div>
    </SidebarLayout>



    : user.poste === "Facturier" ?

    <SidebarLayout title="Envoi de Demande" items={navItemsfac}>
      <div className="grid gap-4 md:grid-cols-2">

      <section className="glass-card p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Toutes les demandes</h2>
        <select
            className="field w-full max-w-[240px]"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Toutes les Demandes</option>
            <option value="Accordée">Accordée</option>
            <option value="En_attente">En attente</option>
            <option value="Rejetée">Rejetée</option>
          </select> 
        </div>

        {error && <p className="mb-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}
        {loading ? (
          <p className="text-slate-500">chargement des Messages...</p>
        ) : ticketss.length === 0 ? (
          <p className="text-slate-500">Pas de Messages disponibles.</p>
        ) : (
          <div className="space-y-3">
            {ticketss.map((ticket) => (
              <article key={ticket._id} className="rounded-xl border border-slate-200/80 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-slate-800">{ticket.subject}</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                   {/** <span className="rounded-full bg-cyan-100 px-2 py-1 capitalize text-cyan-700">
                      {ticket.category.replaceAll("_", " ")}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2 py-1 capitalize text-amber-700">
                      {ticket.priority}
                    </span>
                     */}
                    <span className="rounded-full bg-slate-100 px-2 py-1 capitalize text-slate-700">
                      {ticket.status.replaceAll("_", " ")}
                    </span> par {ticket.repliedByAdminName}
                  </div>
                </div>
                <p className="text-sm text-slate-600">
                  <span className="font-semibold">Employee:</span> {ticket.employeeName} ({ticket.employeeEmail})
                </p>
                <p className="mt-2 text-sm text-slate-700">{ticket.description}</p>

                {ticket.adminReply && (
                  <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm">
                    <p className="font-semibold text-emerald-700">Reponse de: {ticket.repliedByAdminName}</p>
                    <p className="text-emerald-800">{ticket.adminReply}</p>
                  </div>
                )}

                
              </article>
            ))}
          </div>
        )}
      </section>




       <section className="glass-card p-4 sm:p-5">
        <h2 className="mb-2 text-xl font-bold">Message</h2>
        <p className="mb-4 text-sm text-slate-500">
          Adressez une demande au Responsable concernant le traitement d'un dossier.
        </p>
        {error && <p className="mb-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}

        <form onSubmit={submitTicket} className="grid gap-3 mb-5 md:grid-cols-2">
         {/** 
           <select className="field" name="category" value={form.category} onChange={onChange}>
            {categoryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select className="field" name="priority" value={form.priority} onChange={onChange}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          */}

          <input
            className="field md:col-span-2"
            name="subject"
            placeholder="Objet"
            value={form.subject}
            onChange={onChange}
            required
          />

          <textarea
            className="field md:col-span-2"
            name="description"
            rows="5"
            placeholder="Detail de la Demande"
            value={form.description}
            onChange={onChange}
            required
          />

          <button type="submit" className="btn-primary md:col-span-2 md:w-fit" disabled={submitting}>
            {submitting ? "Envoi..." : "Envoyer"}
          </button>
        </form>

        <div className="glass-card mb-5 p-4 sm:p-5">
        <h2 className="mb-3 text-xl font-bold">Mes Demandes</h2>
        {loading ? (
          <p className="text-slate-500">Chargement...</p>
        ) : tickets.length === 0 ? (
          <p className="text-slate-500">Pas de Demandes.</p>
        ) : (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <article key={ticket._id} className="rounded-xl border border-slate-200/80 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-800">{ticket.subject}</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    
                    {/** <span className="rounded-full bg-sky-100 px-2 py-1 capitalize text-sky-700">
                      {ticket.category.replaceAll(" ", " ")}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2 py-1 capitalize text-amber-700">
                      {ticket.priority}
                    </span>

                     */}
                    <span className="rounded-full bg-slate-100 px-2 py-1 capitalize text-slate-700">
                      {ticket.status.replaceAll(" ", " ")}
                    </span> par {ticket.repliedByAdminName}
                    
                  </div>
                </div>
                <p className="mb-3 text-sm text-slate-600">{ticket.description}</p>

                {ticket.adminReply ? (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm">
                    <p className="font-semibold text-emerald-700">
                     Reponse de {ticket.repliedByAdminName ? `(${ticket.repliedByAdminName})` : ""}
                    </p>
                    <p className="text-emerald-800">{ticket.adminReply}</p>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    En attente de réponse.</p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>

        
      </section>

      </div>
    </SidebarLayout>





  : user.poste === "Logisticien" ?

    <SidebarLayout title="Envoi de Demande" items={navItemsl}>
      <div className="grid gap-4 md:grid-cols-2">

      <section className="glass-card p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Toutes les demandes</h2>
         <select
            className="field w-full max-w-[240px]"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Toutes les Demandes</option>
            <option value="Accordée">Accordée</option>
            <option value="En_attente">En attente</option>
            <option value="Rejetée">Rejetée</option>
          </select> 
        </div>

        {error && <p className="mb-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}
        {loading ? (
          <p className="text-slate-500">chargement des Messages...</p>
        ) : ticketss.length === 0 ? (
          <p className="text-slate-500">Pas de Messages disponibles.</p>
        ) : (
          <div className="space-y-3">
            {ticketss.map((ticket) => (
              <article key={ticket._id} className="rounded-xl border border-slate-200/80 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-slate-800">{ticket.subject}</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                   {/** <span className="rounded-full bg-cyan-100 px-2 py-1 capitalize text-cyan-700">
                      {ticket.category.replaceAll("_", " ")}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2 py-1 capitalize text-amber-700">
                      {ticket.priority}
                    </span>
                     */}
                    <span className="rounded-full bg-slate-100 px-2 py-1 capitalize text-slate-700">
                      {ticket.status.replaceAll("_", " ")}
                    </span> par {ticket.repliedByAdminName}
                  </div>
                </div>
                <p className="text-sm text-slate-600">
                  <span className="font-semibold">Employee:</span> {ticket.employeeName} ({ticket.employeeEmail})
                </p>
                <p className="mt-2 text-sm text-slate-700">{ticket.description}</p>

                {ticket.adminReply && (
                  <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm">
                    <p className="font-semibold text-emerald-700">Reponse de: {ticket.repliedByAdminName}</p>
                    <p className="text-emerald-800">{ticket.adminReply}</p>
                  </div>
                )}

                
              </article>
            ))}
          </div>
        )}
      </section>




      <section className="glass-card p-4 sm:p-5">
        <h2 className="mb-2 text-xl font-bold">Message</h2>
        <p className="mb-4 text-sm text-slate-500">
          Adressez une demande au Responsable concernant le traitement d'un dossier.
        </p>
        {error && <p className="mb-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}

        <form onSubmit={submitTicket} className="grid gap-3 mb-5 md:grid-cols-2">
         {/** 
           <select className="field" name="category" value={form.category} onChange={onChange}>
            {categoryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select className="field" name="priority" value={form.priority} onChange={onChange}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          */}

          <input
            className="field md:col-span-2"
            name="subject"
            placeholder="Objet"
            value={form.subject}
            onChange={onChange}
            required
          />

          <textarea
            className="field md:col-span-2"
            name="description"
            rows="5"
            placeholder="Detail de la Demande"
            value={form.description}
            onChange={onChange}
            required
          />

          <button type="submit" className="btn-primary md:col-span-2 md:w-fit" disabled={submitting}>
            {submitting ? "Envoi..." : "Envoyer"}
          </button>
        </form>

        <div className="glass-card mb-5 p-4 sm:p-5">
        <h2 className="mb-3 text-xl font-bold">Mes Demandes</h2>
        {loading ? (
          <p className="text-slate-500">Chargement...</p>
        ) : tickets.length === 0 ? (
          <p className="text-slate-500">Pas de Demandes.</p>
        ) : (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <article key={ticket._id} className="rounded-xl border border-slate-200/80 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-800">{ticket.subject}</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    
                    {/** <span className="rounded-full bg-sky-100 px-2 py-1 capitalize text-sky-700">
                      {ticket.category.replaceAll(" ", " ")}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2 py-1 capitalize text-amber-700">
                      {ticket.priority}
                    </span>

                     */}
                    <span className="rounded-full bg-slate-100 px-2 py-1 capitalize text-slate-700">
                      {ticket.status.replaceAll(" ", " ")}
                    </span> par {ticket.repliedByAdminName}
                    
                  </div>
                </div>
                <p className="mb-3 text-sm text-slate-600">{ticket.description}</p>

                {ticket.adminReply ? (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm">
                    <p className="font-semibold text-emerald-700">
                     Reponse de {ticket.repliedByAdminName ? `(${ticket.repliedByAdminName})` : ""}
                    </p>
                    <p className="text-emerald-800">{ticket.adminReply}</p>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    En attente de réponse.</p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>

        
      </section>

      </div>
    </SidebarLayout>


   
: user.poste === "Comptable" ?

   <SidebarLayout title="Envoi de Demande" items={navItemsc}>

<div className="grid gap-4 md:grid-cols-2">

      <section className="glass-card p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Toutes les demandes</h2>
          <select
            className="field w-full max-w-[240px]"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Toutes les Demandes</option>
            <option value="Accordée">Accordée</option>
            <option value="En_attente">En attente</option>
            <option value="Rejetée">Rejetée</option>
          </select> 
        </div>

        {error && <p className="mb-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}
        {loading ? (
          <p className="text-slate-500">chargement des Messages...</p>
        ) : ticketss.length === 0 ? (
          <p className="text-slate-500">Pas de Messages disponibles.</p>
        ) : (
          <div className="space-y-3">
            {ticketss.map((ticket) => (
              <article key={ticket._id} className="rounded-xl border border-slate-200/80 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-slate-800">{ticket.subject}</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                   {/** <span className="rounded-full bg-cyan-100 px-2 py-1 capitalize text-cyan-700">
                      {ticket.category.replaceAll("_", " ")}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2 py-1 capitalize text-amber-700">
                      {ticket.priority}
                    </span>
                     */}
                    <span className="rounded-full bg-slate-100 px-2 py-1 capitalize text-slate-700">
                      {ticket.status.replaceAll("_", " ")}
                    </span> par {ticket.repliedByAdminName}
                  </div>
                </div>
                <p className="text-sm text-slate-600">
                  <span className="font-semibold">De:</span> {ticket.employeeName} ({ticket.employeeEmail})
                </p>
                <p className="mt-2 text-sm text-slate-700">{ticket.description}</p>

                {ticket.adminReply && (
                  <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm">
                    <p className="font-semibold text-emerald-700">Reponse de: {ticket.repliedByAdminName}</p>
                    <p className="text-emerald-800">{ticket.adminReply}</p>
                  </div>
                )}

                
              </article>
            ))}
          </div>
        )}
      </section>




      <section className="glass-card p-4 sm:p-5">
        <h2 className="mb-2 text-xl font-bold">Message</h2>
        <p className="mb-4 text-sm text-slate-500">
          Adressez une demande au Responsable concernant le traitement d'un dossier.
        </p>
        {error && <p className="mb-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}

        <form onSubmit={submitTicket} className="grid gap-3 mb-5 md:grid-cols-2">
         {/** 
           <select className="field" name="category" value={form.category} onChange={onChange}>
            {categoryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select className="field" name="priority" value={form.priority} onChange={onChange}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          */}

          <input
            className="field md:col-span-2"
            name="subject"
            placeholder="Objet"
            value={form.subject}
            onChange={onChange}
            required
          />

          <textarea
            className="field md:col-span-2"
            name="description"
            rows="5"
            placeholder="Detail de la Demande"
            value={form.description}
            onChange={onChange}
            required
          />

          <button type="submit" className="btn-primary md:col-span-2 md:w-fit" disabled={submitting}>
            {submitting ? "Envoi..." : "Envoyer"}
          </button>
        </form>

        <div className="glass-card mb-5 p-4 sm:p-5">
        <h2 className="mb-3 text-xl font-bold">Mes Demandes</h2>
        {loading ? (
          <p className="text-slate-500">Chargement...</p>
        ) : tickets.length === 0 ? (
          <p className="text-slate-500">Pas de Demandes.</p>
        ) : (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <article key={ticket._id} className="rounded-xl border border-slate-200/80 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-800">{ticket.subject}</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    
                    {/** <span className="rounded-full bg-sky-100 px-2 py-1 capitalize text-sky-700">
                      {ticket.category.replaceAll(" ", " ")}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2 py-1 capitalize text-amber-700">
                      {ticket.priority}
                    </span>

                     */}
                    <span className="rounded-full bg-slate-100 px-2 py-1 capitalize text-slate-700">
                      {ticket.status.replaceAll(" ", " ")}
                    </span> par {ticket.repliedByAdminName}
                    
                  </div>
                </div>
                <p className="mb-3 text-sm text-slate-600">{ticket.description}</p>

                {ticket.adminReply ? (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm">
                    <p className="font-semibold text-emerald-700">
                     Reponse de {ticket.repliedByAdminName ? `(${ticket.repliedByAdminName})` : ""}
                    </p>
                    <p className="text-emerald-800">{ticket.adminReply}</p>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    En attente de réponse.</p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>

        
      </section>


      

      </div>
    </SidebarLayout>

    : null
     
     }


    

  </>
  );
};

export default EmployeeTicketsPage;
