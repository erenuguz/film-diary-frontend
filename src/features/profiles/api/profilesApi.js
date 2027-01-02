import {getJson, requestJson} from '@/api/httpClient';
export const profileHref = username => '/users/' + encodeURIComponent(username);
export const avatarUrl = username => '/api/profiles/by-username/' + encodeURIComponent(username) + '/avatar';
export function getProfile(username, signal) { return getJson('/api/profiles/by-username/' + encodeURIComponent(username), {signal}); }
export function searchUsers(query, page, signal) { return getJson('/api/profiles/search?' + new URLSearchParams({query,page:String(page)}), {signal}); }
export function saveProfile(fields) { return requestJson('/api/settings/public-profile',{method:'PUT',json:fields,csrf:true}); }
export function getPrivacy(signal) { return getJson('/api/settings/privacy',{signal}); }
export function savePrivacy(fields) { return requestJson('/api/settings/privacy',{method:'PUT',json:fields,csrf:true}); }
export function saveAvatar(file) { const body = new FormData(); body.append('file',file); return requestJson('/api/settings/avatar',{method:'PUT',body,csrf:true}); }
export function removeAvatar() { return requestJson('/api/settings/avatar',{method:'DELETE',csrf:true}); }
