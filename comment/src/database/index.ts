export interface commentSchema {
  commentid: string;
  text: string;
}
export const commentsDb: Record<string, commentSchema[]> = {};
