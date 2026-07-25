import React from "react";

interface PageProps {
  params: Promise<{
    segments?: string[]
  }>
}

export default async function Pages({ params }: PageProps){
    return (
        <main>
            <section className="container">
                <h1>Pages</h1>
            </section>
        </main>
    )
}