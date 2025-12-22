export interface Review {
  id: string;
  userId: string;
  courtId: string;
  rating: number;
  comment?: string;
  createdAt: Date;
}
