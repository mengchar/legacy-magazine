import {CheckmarkCircleIcon} from '@sanity/icons/CheckmarkCircle'
import {ClockIcon} from '@sanity/icons/Clock'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import type {StructureResolver} from 'sanity/structure'

const API_VERSION = '2026-11-24'

/**
 * The Studio's left-hand menu. Comments get two lists: the approval queue
 * (drafts, still private) and the approved ones (published, on the site).
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Legacy Magazine')
    .items([
      S.documentTypeListItem('article').title('Articles').icon(DocumentTextIcon),
      S.divider(),
      S.listItem()
        .title('Comments to approve')
        .icon(ClockIcon)
        .child(
          S.documentList()
            .title('Comments to approve')
            .schemaType('comment')
            .apiVersion(API_VERSION)
            .filter('_type == "comment" && _id in path("drafts.**")')
            .defaultOrdering([{field: 'submittedAt', direction: 'desc'}]),
        ),
      S.listItem()
        .title('Approved comments')
        .icon(CheckmarkCircleIcon)
        .child(
          S.documentList()
            .title('Approved comments')
            .schemaType('comment')
            .apiVersion(API_VERSION)
            .filter('_type == "comment" && !(_id in path("drafts.**"))')
            .defaultOrdering([{field: 'submittedAt', direction: 'desc'}]),
        ),
    ])
