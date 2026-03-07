import { supabase } from '@/lib/supabase'

export default async function Home() {
  const { data, error } = await supabase
    .from('notes')
    .select('*')

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">Supabase Test</h1>

      {error ? (
        <p>{error.message}</p>
      ) : (
        <ul>
          {data?.map((note) => (
            <li key={note.id}>{note.title}</li>
          ))}
        </ul>
      )}
    </main>
  )
}