import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest } from 'next/server';
import { HttpError, requireStudioUser } from '@/lib/auth/server';

const ALLOWED_COLLECTIONS_STR = process.env.ALLOWED_COLLECTIONS;
const ALLOWED_COLLECTIONS: string[] = ALLOWED_COLLECTIONS_STR?.split(',') || [];

export async function POST(request: NextRequest) {
  try {
    await requireStudioUser(request);
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return Response.json({ error: 'Invalid Json Body' }, { status: 400 });
    }

    const collection = (body as { collection: string })?.collection;

    if (!collection) {
      return Response.json(
        { error: 'Collection not provided' },
        { status: 400 }
      );
    }

    if (typeof collection !== 'string' || !collection.trim()) {
      return Response.json(
        { error: 'Invalid collection provided' },
        { status: 400 }
      );
    }

    if (!ALLOWED_COLLECTIONS.includes(collection)) {
      return Response.json({ error: 'Unknown collection' }, { status: 400 });
    }

    revalidateTag(collection, { expire: 0 });
    revalidatePath('/');
    revalidatePath('/sitemap.xml');

    return Response.json({ ok: true, collection: collection });
  } catch (error) {
    if (error instanceof HttpError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    return Response.json(
      { error: 'Could not revalidate blogs.' },
      { status: 500 }
    );
  }
}
