import { useTitle } from "@/lib/useTitle";

export const BlogPage = () => {
  useTitle("Blog");
  return (
    <article className="mx-auto max-w-2xl space-y-4 px-5 py-10 text-lg leading-relaxed [&_h2]:pt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:leading-snug">
      <h1 className="text-4xl font-extrabold tracking-tight">Three JavaScript questions</h1>

      <h2>What is the scope of var, let and const?</h2>
      <p>
        <code>var</code> belongs to the whole function around it. It can be declared again and changed.
      </p>
      <p>
        <code>let</code> belongs to the block around it. It can be changed, but not declared again in the same
        block.
      </p>
      <p>
        <code>const</code> also belongs to its block. It can be neither declared again nor given a new value.
        An object kept in a <code>const</code> can still have its contents changed.
      </p>

      <h2>When do you use null and undefined?</h2>
      <p>
        <code>null</code> is a value you set yourself to say that something is empty on purpose.
      </p>
      <p>
        <code>undefined</code> is what JavaScript gives you when nothing has been set: a variable without a
        value, a missing argument, or a property that does not exist.
      </p>

      <h2>What is a REST API?</h2>
      <p>
        REST stands for Representational State Transfer. It is a set of conventions for web services. Each
        thing the service knows about has its own URL, and standard HTTP methods such as GET, POST, PUT and
        DELETE say what to do with it. The data usually travels as JSON.
      </p>
    </article>
  );
};
