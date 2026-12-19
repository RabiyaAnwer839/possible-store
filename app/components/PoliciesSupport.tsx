import Link from "next/link";
import { policies } from "../data/policies";

export default function PoliciesSupport() {
  return (
    <section className="policies-support">
      <div className="policies-heading">
        <h2>Policies &amp; Support</h2>
      </div>

      <div className="policies-grid">
        {policies.map((policy) => (
          <article className="policy-card" key={policy.slug}>
            <h3>{policy.title}</h3>

            <p>{policy.summary}</p>

            <Link href={`/policies/${policy.slug}`} className="view-button">
              VIEW
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}