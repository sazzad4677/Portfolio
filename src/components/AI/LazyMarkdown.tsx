"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import type { Components } from "react-markdown";

/**
 * `react-markdown` pulls in the whole micromark/remark/rehype parser chain
 * (~150 kB parsed) which is dead weight until an assistant reply is actually
 * on screen. Loading it on demand keeps it out of the initial route bundle.
 */
const ReactMarkdown = dynamic(() => import("react-markdown"), { ssr: false });

export default function LazyMarkdown({
    children,
    components,
}: {
    children: string;
    components?: Components;
}) {
    return (
        <Suspense fallback={<span className="whitespace-pre-wrap">{children}</span>}>
            <ReactMarkdown components={components}>{children}</ReactMarkdown>
        </Suspense>
    );
}
