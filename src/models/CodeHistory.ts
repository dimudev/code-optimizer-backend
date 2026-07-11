import moongose, { model } from 'mongoose'

const  { Schema } = moongose

export type CodeAction = 'optimize' |  'bugs' | 'explain'

export interface ICodeHistory {
  originalCode: string
  action: CodeAction
  aiResponse: string
  createdAt: Date
  updatedAt: Date
}

const codeHistorySchema = new Schema<ICodeHistory>(
  {
    originalCode: {type: String, required: true},
    action: {
      type: String,
      required: true,
      enum: ['optimize', 'bugs', 'explain']
    },
    aiResponse: {type: String, required: true}
  },
  {
    timestamps: true,
    toJSON: {
       transform: (_doc, ret: Record<string, any>) => {
        ret.id = ret._id.toString()
        delete ret._id
        delete ret.__v
        return ret
      }
    }
  }
)

export const CodeHistory = model<ICodeHistory>('CodeHistory', codeHistorySchema)