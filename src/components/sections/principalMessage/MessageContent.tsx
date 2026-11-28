import Container from '@/components/layout/Container'
import type { MessageContentData } from '@/template/principal-message/types'
import RichText from '@/components/RichText'
import { Animate, Stagger } from '@/components/animations'

export interface MessageContentProps {
  data: MessageContentData
}

export default function MessageContent({ data }: MessageContentProps) {
  if (!data.enabled) return null

  return (
    <section className="pb-20 bg-background relative z-10">
      <Container>
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-14">

          <Stagger>
            {/* Header */}
            {data.title && (
              <Animate as="div" variant="fadeUp" className="mb-10 flex items-center gap-4">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h3 className="text-xl md:text-2xl font-bold text-dark tracking-tight">
                  {data.title}
                </h3>
              </Animate>
            )}

            {/* Rich Text Content */}
            <Animate as="div" variant="fadeUp" className="prose prose-lg max-w-none prose-headings:text-dark prose-p:text-muted prose-a:text-primary prose-p:leading-relaxed prose-strong:text-dark">
              <RichText data={data.content} />
            </Animate>
          </Stagger>

        </div>
      </Container>
    </section>
  )
}
