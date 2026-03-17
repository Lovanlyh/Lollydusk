const MEMBERS = [
  {
    name: "Ivann",
    role: "Chanteur",
    description: null,
    image: "/Ivann.png",
  },
  {
    name: "Thierry.C",
    role: "Batteur",
    description: null,
    image: "/thierryC.png",
  },
  {
    name: "Thierry.P",
    role: "Guitariste",
    description: null,
    image: "/thierryP.png",
  },
  {
    name: "Noël",
    role: "Guitariste",
    description: null,
    image: "/Noel.png",
  },
  {
    name: "Patrice",
    role: "Guitariste",
    description: null,
    image: "/Patrice.png",
  },
]

function MemberCard({ name, role, description, image }) {
  return (
    <article className="rounded-2xl bg-white p-5 text-gray-950 shadow-sm ring-1 ring-gray-200 transition hover:bg-gray-50">
      <div className="flex items-start gap-4">
        <img
          src={image}
          alt={name}
          className="h-20 w-20 flex-none rounded-xl object-cover ring-1 ring-gray-200"
          loading="lazy"
        />
        <div className="min-w-0">
          <div className="truncate text-lg font-semibold leading-tight">{name}</div>
          <div className="truncate text-sm text-gray-600">{role}</div>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-gray-700">{description}</p>
    </article>
  )
}

export default function Members() {
  return (
    <section className="bg-gray-300 pb-16 text-gray-950">
      <div className="h-24 bg-gradient-to-b from-gray-950 via-gray-950 to-gray-300" />
      <div className="mx-auto max-w-7xl px-6 pt-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Nos Membres</h2>
          <p className="mt-2 text-gray-600">
            Présentation rapide du groupe, membre par membre.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MEMBERS.map((m) => (
            <MemberCard
              key={m.name}
              name={m.name}
              role={m.role}
              description={m.description}
              image={m.image}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

