import { nanoid } from 'nanoid';

export const generateNanoid = (length)=>{ //helps to create nanoid
  return nanoid(length);
}