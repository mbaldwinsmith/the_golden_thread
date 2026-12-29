import Garden from './components/Garden.jsx'
import ReaderPanel from './components/garden/ReaderPanel.jsx'
import { poemAt } from './publication.js'
import { POEMS } from './data/poems.js'

export default function App({ path = '/' }) {
  const poem = poemAt(path)
  return poem ? <ReaderPanel poem={poem} index={POEMS.indexOf(poem)} total={POEMS.length} /> : <Garden />
}
