import PageTitle from '../components/PageTitle.jsx';
import { Link } from '../lib/router.jsx';

export function Privacy() {
  return (
    <>
      <PageTitle video="flames" title="Privacy policy" text="What we ask for when you order or reserve, and why." />
      <div className="wrap section narrow legal">
        <h2>What we collect</h2>
        <p>When you place an order or reserve a table we ask for your name, phone number and, for delivery, your address. You can add a note for the kitchen.</p>
        <h2>How we use it</h2>
        <p>We use these details only to prepare your order, contact you about it and let you track it. We do not sell them or use them for advertising.</p>
        <h2>Your browser</h2>
        <p>Your cart is kept in your browser on your own device. Clearing your browser data removes it.</p>
        <h2>Questions</h2>
        <p>Call the Banani branch on the number in the footer and we will help.</p>
      </div>
    </>
  );
}

export function Terms() {
  return (
    <>
      <PageTitle video="flames" title="Terms & conditions" text="The simple rules for ordering and reserving." />
      <div className="wrap section narrow legal">
        <h2>Orders</h2>
        <p>An order is final only after the restaurant confirms it. Prices and availability can change, and the total shown at checkout is what you pay.</p>
        <h2>Reservations</h2>
        <p>A table request is confirmed once the restaurant accepts it. Please call us if your plans change.</p>
        <h2>Photos</h2>
        <p>Food photos are illustrative stock images and may differ from what is served. See the <Link to="/photo-credits">photo credits</Link>.</p>
      </div>
    </>
  );
}
