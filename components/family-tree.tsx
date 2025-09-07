"use client"

import Link from "next/link"
import { getMemberById } from "@/lib/data"
import type { TreeNode } from "@/lib/types"

// Simple visual tree using nested lists and connector lines
export function FamilyTree({ root }: { root: TreeNode }) {
  return (
    <div className="overflow-x-auto">
      <ul className="min-w-[720px] mx-auto w-max">
        <TreeNodeItem node={root} />
      </ul>
    </div>
  )
}

function NodeCard({ id }: { id: string }) {
  const m = getMemberById(id)!
  return (
    <Link href={`/members/${id}`} className="block">
      <div className="bg-card text-card-foreground border rounded-md px-3 py-2 text-center hover:border-rose-600 transition-colors">
        <div className="font-medium">{m.name}</div>
        <div className="text-xs text-slate-500">{m.relation}</div>
      </div>
    </Link>
  )
}

function TreeNodeItem({ node }: { node: TreeNode }) {
  const hasChildren = (node.children?.length || 0) > 0
  return (
    <li className="list-none text-center">
      <div className="inline-block">
        <NodeCard id={node.memberId} />
      </div>
      {hasChildren && (
        <div className="pt-4">
          <div className="mx-auto h-4 w-px bg-slate-300 dark:bg-slate-700" />
          <ul className="mt-2 flex items-start justify-center gap-8">
            {node.children!.map((child, idx) => (
              <li key={idx} className="list-none relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-px h-4 bg-slate-300 dark:bg-slate-700" />
                <TreeNodeItem node={child} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  )
}
