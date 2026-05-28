// ייצוא שיחה לקובץ docx להורדה
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';
import type { Conversation } from '@/types/chat.types';
import { formatDateTime } from '@/utils/date';

// יוצר פסקה לכל הודעה
const buildMessageParagraph = (
  role: string,
  content: string,
  ts: number,
): Paragraph =>
  new Paragraph({
    bidirectional: true,
    children: [
      new TextRun({ text: `[${formatDateTime(ts)}] ${role}: `, bold: true, rightToLeft: true }),
      new TextRun({ text: content, rightToLeft: true }),
    ],
  });

// יוצר ומוריד קובץ docx של שיחה נתונה
export const exportConversationToDocx = async (
  conversation: Conversation,
): Promise<void> => {
  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            bidirectional: true,
            children: [
              new TextRun({
                text: conversation.title || 'שיחת Zchat',
                bold: true,
                rightToLeft: true,
              }),
            ],
          }),
          ...conversation.messages.map((m) =>
            buildMessageParagraph(m.role, m.content, m.createdAt),
          ),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `zchat_${conversation.id}.docx`;
  saveAs(blob, fileName);
};
