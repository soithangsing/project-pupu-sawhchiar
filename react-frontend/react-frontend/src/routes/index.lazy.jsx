import { createLazyFileRoute, Link } from '@tanstack/react-router'

export const Route = createLazyFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div className='index'>
        <div className='index-brand'>
          <h1>Welcome to Pupu Sawhchiar</h1>
          <p>Serving the Best sawhchiar on Earth & Mars</p>
        </div>
        <ul>
            <li>
                <Link to="/order">Place an order</Link>
            </li>
            <li>
                <Link to="/past">Past Orders</Link>
            </li>
            <li>
                <Link to="/contact">Talk to Us</Link>
            </li>
        </ul>
    </div>
  )
}