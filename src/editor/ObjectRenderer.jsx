import Sofa from '../components/Sofa'
import Table from '../components/Table'
import TV from '../components/TV'
import Rack from '../components/Rack'
import PS5 from '../components/PS5'
import Window from '../components/Window'
import Floor from '../components/Floor'
import Carpet from '../components/Carpet'
import { Wardrobe, Bookshelf } from '../components/Cabinet'
import SideTable from '../components/SideTable'
import PrimitiveObject from '../components/PrimitiveObject'

export default function ObjectRenderer({ object }) {
  switch (object.type) {
    case 'floor':
      return <Floor object={object} />
    case 'carpet':
      return <Carpet object={object} />
    case 'sofa':
      return <Sofa />
    case 'table':
      return <Table />
    case 'tv':
      return <TV />
    case 'rack':
      return <Rack />
    case 'ps5':
      return <PS5 />
    case 'window':
      return <Window />
    case 'wardrobe':
      return <Wardrobe />
    case 'bookshelf':
      return <Bookshelf />
    case 'sideTable':
      return <SideTable />
    case 'box':
    case 'sphere':
    case 'cylinder':
      return <PrimitiveObject object={object} />
    default:
      return null
  }
}
