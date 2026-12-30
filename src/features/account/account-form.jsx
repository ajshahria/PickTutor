'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { authClient } from '@/lib/auth-client';
import { clearToken } from '@/lib/api-client';
import { Avatar } from '@/ui/avatar';
import { Button } from '@/ui/button';
import { Field, FormError } from '@/ui/form';

export function AccountForm({ user }) {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [image, setImage] = useState(user.image || '');
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const validImage = /^https:\/\/\S+\.\S+/.test(image.trim());

  const save = async (event) => {
    event.preventDefault();
    const found = {
      ...(name.trim().length < 2 && { name: 'Enter your name.' }),
      ...(image.trim() && !validImage && { image: 'Use a link that starts with https://' }),
    };
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    const { error } = await authClient.updateUser({ name: name.trim(), image: image.trim() || null }).catch(() => ({ error: { message: 'We could not reach PickTutor. Please try again.' } }));
    setBusy(false);
    if (error) return setErrors({ form: error.message || 'Your changes were not saved.' });
    clearToken();
    toast.success('Your account is saved.');
    router.refresh();
  };

  return (
    <form onSubmit={save} noValidate className="flex max-w-xl flex-col gap-6">
      <Field label="Name" error={errors.name}>{(props) => <input {...props} autoComplete="name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />}</Field>
      <div className="flex items-end gap-4">
        <Avatar src={validImage ? image.trim() : null} name={name} size={72} />
        <Field label="Photo link" optional error={errors.image} className="flex-1">{(props) => <input {...props} type="url" maxLength={500} placeholder="https://" value={image} onChange={(e) => setImage(e.target.value)} />}</Field>
      </div>
      <div><p className="font-semibold">Email</p><p className="text-muted">{user.email}</p></div>
      <FormError>{errors.form}</FormError>
      <div><Button type="submit" busy={busy}>Save changes</Button></div>
    </form>
  );
}
